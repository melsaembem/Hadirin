-- 1. Create Enums for Roles and Status
CREATE TYPE user_role AS ENUM ('admin', 'guru');
CREATE TYPE attendance_status AS ENUM ('hadir', 'izin', 'sakit', 'alpa');
CREATE TYPE attendance_type AS ENUM ('guru', 'siswa');

-- 2. Create Profiles Table (Links to Supabase Auth)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  name TEXT NOT NULL,
  role user_role DEFAULT 'guru' NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 3. Create Students Table
CREATE TABLE students (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nisn TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  class TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 4. Create Attendances Table
CREATE TABLE attendances (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  student_id UUID REFERENCES students(id) ON DELETE CASCADE,
  date DATE DEFAULT CURRENT_DATE NOT NULL,
  status attendance_status NOT NULL,
  type attendance_type NOT NULL,
  recorded_by UUID REFERENCES profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  
  -- Ensure a teacher/student only has one record per day
  CONSTRAINT unique_daily_attendance UNIQUE (user_id, student_id, date, type)
);

-- 5. Enable Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendances ENABLE ROW LEVEL SECURITY;

-- 6. RLS Policies for Profiles
CREATE POLICY "Public profiles are viewable by everyone." ON profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can update own profile." ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Admins can manage all profiles." ON profiles
  USING (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- 7. RLS Policies for Students
CREATE POLICY "Students are viewable by authenticated users." ON students
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Admins can manage students." ON students
  USING (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- 8. RLS Policies for Attendances
CREATE POLICY "Attendances are viewable by authenticated users." ON attendances
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Users can manage their own attendance or student attendance." ON attendances
  USING (
    auth.uid() = user_id OR 
    auth.uid() = recorded_by OR
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- 9. Trigger to create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER 
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  is_first_user BOOLEAN;
BEGIN
  -- Cek apakah ini user pertama yang mendaftar
  SELECT NOT EXISTS (SELECT 1 FROM public.profiles) INTO is_first_user;

  -- Masukkan data ke tabel profiles
  INSERT INTO public.profiles (id, name, role)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'name', 'User Baru'),
    CASE WHEN is_first_user THEN 'admin'::user_role ELSE 'guru'::user_role END
  );
  
  RETURN new;
EXCEPTION WHEN OTHERS THEN
  -- Jika terjadi error di database, user tetap dibuat di auth.users 
  -- agar proses signup tidak gagal total
  RETURN new;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Pastikan izin yang benar
GRANT ALL ON TABLE public.profiles TO postgres;
GRANT ALL ON TABLE public.profiles TO service_role;

-- 10. Insert Mock Students
INSERT INTO students (nisn, name, class) VALUES
('0012345678', 'Budi Santoso', 'XII IPA 1'),
('0012345679', 'Siti Aminah', 'XII IPA 1'),
('0012345680', 'Andi Wijaya', 'XII IPA 2'),
('0012345681', 'Dewi Lestari', 'XII IPA 2');

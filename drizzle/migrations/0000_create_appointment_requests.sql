CREATE TABLE public.appointment_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_name text NOT NULL CHECK (char_length(patient_name) BETWEEN 2 AND 100),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
  phone text NOT NULL CHECK (char_length(phone) BETWEEN 7 AND 20),
  service text NOT NULL CHECK (service IN ('root-canal', 'teeth-whitening', 'orthodontics', 'dental-implants', 'smile-makeover', 'family-dentistry')),
  appointment_type text NOT NULL CHECK (appointment_type IN ('clinic', 'virtual')),
  preferred_date date NOT NULL,
  preferred_time text NOT NULL CHECK (preferred_time IN ('morning', 'afternoon', 'evening')),
  notes text CHECK (notes IS NULL OR char_length(notes) <= 1000),
  consent boolean NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT INSERT ON public.appointment_requests TO anon;
GRANT INSERT ON public.appointment_requests TO authenticated;
GRANT ALL ON public.appointment_requests TO service_role;

ALTER TABLE public.appointment_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Patients can submit appointment requests"
ON public.appointment_requests
FOR INSERT
TO anon, authenticated
WITH CHECK (status = 'pending' AND consent = true);
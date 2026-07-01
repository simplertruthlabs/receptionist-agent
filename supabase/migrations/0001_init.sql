create table if not exists calls (
  id uuid primary key default gen_random_uuid(),
  twilio_call_sid text unique not null,
  caller_number text not null,
  caller_name text,
  reason text,
  is_emergency boolean default false,
  status text default 'in_progress', -- in_progress | completed | failed
  transcript jsonb default '[]'::jsonb,
  created_at timestamptz default now(),
  ended_at timestamptz
);

create table if not exists appointments (
  id uuid primary key default gen_random_uuid(),
  call_id uuid references calls(id),
  patient_name text not null,
  patient_phone text not null,
  reason text,
  requested_time timestamptz,
  confirmed_time timestamptz,
  status text default 'pending', -- pending | confirmed | callback_requested | cancelled
  sms_confirmation_sid text,
  created_at timestamptz default now()
);

create index if not exists idx_calls_created_at on calls(created_at desc);
create index if not exists idx_appointments_status on appointments(status);

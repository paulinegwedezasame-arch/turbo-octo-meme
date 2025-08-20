-- Sample Data for Medicare Healthcare App
-- Version: 2.0 - Comprehensive Test Data
-- Updated: 2024-03-15
-- Includes: Multi-role users, Labs, Integrations, Settings, Sample transactions

-- Clear existing data (for development only)
-- TRUNCATE TABLE users CASCADE;

-- =============================================
-- SAMPLE USERS (Multi-role system)
-- =============================================

-- Sample Patients
INSERT INTO users (id, email, password_hash, phone, user_type, is_active, is_verified, email_verified_at, two_factor_enabled) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'patient1@medicare.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewvBH/lH8l9o4bFu', '+1-555-0101', 'patient', true, true, CURRENT_TIMESTAMP, false),
('550e8400-e29b-41d4-a716-446655440002', 'patient2@medicare.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewvBH/lH8l9o4bFu', '+1-555-0102', 'patient', true, true, CURRENT_TIMESTAMP, false),
('550e8400-e29b-41d4-a716-446655440003', 'patient3@medicare.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewvBH/lH8l9o4bFu', '+1-555-0103', 'patient', true, true, CURRENT_TIMESTAMP, true);

-- Sample Doctors
INSERT INTO users (id, email, password_hash, phone, user_type, is_active, is_verified, email_verified_at, two_factor_enabled) VALUES
('550e8400-e29b-41d4-a716-446655440011', 'doctor1@medicare.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewvBH/lH8l9o4bFu', '+1-555-0111', 'doctor', true, true, CURRENT_TIMESTAMP, true),
('550e8400-e29b-41d4-a716-446655440012', 'doctor2@medicare.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewvBH/lH8l9o4bFu', '+1-555-0112', 'doctor', true, true, CURRENT_TIMESTAMP, true),
('550e8400-e29b-41d4-a716-446655440013', 'doctor3@medicare.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewvBH/lH8l9o4bFu', '+1-555-0113', 'doctor', true, true, CURRENT_TIMESTAMP, false);

-- Sample Labs
INSERT INTO users (id, email, password_hash, phone, user_type, is_active, is_verified, email_verified_at, two_factor_enabled) VALUES
('550e8400-e29b-41d4-a716-446655440021', 'lab1@medicare.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewvBH/lH8l9o4bFu', '+1-555-0121', 'lab', true, true, CURRENT_TIMESTAMP, true),
('550e8400-e29b-41d4-a716-446655440022', 'lab2@medicare.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewvBH/lH8l9o4bFu', '+1-555-0122', 'lab', true, true, CURRENT_TIMESTAMP, false);

-- Sample Admins
INSERT INTO users (id, email, password_hash, phone, user_type, is_active, is_verified, email_verified_at, two_factor_enabled) VALUES
('550e8400-e29b-41d4-a716-446655440031', 'admin1@medicare.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewvBH/lH8l9o4bFu', '+1-555-0131', 'admin', true, true, CURRENT_TIMESTAMP, true),
('550e8400-e29b-41d4-a716-446655440032', 'admin2@medicare.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewvBH/lH8l9o4bFu', '+1-555-0132', 'admin', true, true, CURRENT_TIMESTAMP, true);

-- =============================================
-- USER PROFILES
-- =============================================

-- Patient profiles
INSERT INTO user_profiles (user_id, first_name, last_name, date_of_birth, gender, address_street, address_city, address_state, address_zip_code, emergency_contact_name, emergency_contact_phone, insurance_provider, insurance_policy_number) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'John', 'Smith', '1985-03-15', 'male', '123 Main St', 'New York', 'NY', '10001', 'Jane Smith', '+1-555-0201', 'BlueCross BlueShield', 'BC123456789'),
('550e8400-e29b-41d4-a716-446655440002', 'Sarah', 'Johnson', '1990-07-22', 'female', '456 Oak Ave', 'Los Angeles', 'CA', '90210', 'Mike Johnson', '+1-555-0202', 'Aetna', 'AET987654321'),
('550e8400-e29b-41d4-a716-446655440003', 'Michael', 'Brown', '1978-11-08', 'male', '789 Pine Rd', 'Chicago', 'IL', '60601', 'Lisa Brown', '+1-555-0203', 'Cigna', 'CIG456789123');

-- Doctor profiles (will be created via doctors table)
-- Admin profiles (will be created via admins table)

-- =============================================
-- DOCTOR PROFILES AND SETTINGS
-- =============================================

-- Doctors extended info
INSERT INTO doctors (id, user_id, license_number, specialties, years_of_experience, consultation_fee, is_verified, license_verified, face_verified, is_online, is_on_call, rating, review_count, languages, education, certifications) VALUES
('650e8400-e29b-41d4-a716-446655440011', '550e8400-e29b-41d4-a716-446655440011', 'MD123456789', ARRAY['Cardiology', 'Internal Medicine'], 15, 150.00, true, true, true, true, false, 4.8, 127, ARRAY['English', 'Spanish'], 
 '[{"degree": "MD", "institution": "Harvard Medical School", "year": 2008}, {"degree": "Residency", "institution": "Johns Hopkins Hospital", "year": 2012}]'::jsonb,
 '[{"name": "Board Certified Cardiologist", "issuer": "American Board of Cardiology", "year": 2013}]'::jsonb),
('650e8400-e29b-41d4-a716-446655440012', '550e8400-e29b-41d4-a716-446655440012', 'MD987654321', ARRAY['Dermatology'], 8, 120.00, true, true, true, false, true, 4.6, 89, ARRAY['English', 'French'], 
 '[{"degree": "MD", "institution": "Stanford Medical School", "year": 2015}, {"degree": "Dermatology Residency", "institution": "UCSF Medical Center", "year": 2019}]'::jsonb,
 '[{"name": "Board Certified Dermatologist", "issuer": "American Board of Dermatology", "year": 2020}]'::jsonb),
('650e8400-e29b-41d4-a716-446655440013', '550e8400-e29b-41d4-a716-446655440013', 'MD456789123', ARRAY['Pediatrics', 'Family Medicine'], 12, 100.00, true, true, false, true, false, 4.9, 203, ARRAY['English'], 
 '[{"degree": "MD", "institution": "Yale School of Medicine", "year": 2011}, {"degree": "Pediatrics Residency", "institution": "Children\'s Hospital Boston", "year": 2014}]'::jsonb,
 '[{"name": "Board Certified Pediatrician", "issuer": "American Board of Pediatrics", "year": 2015}]'::jsonb);

-- Doctor availability schedules
INSERT INTO doctor_availability (doctor_id, day_of_week, start_time, end_time, is_active) VALUES
-- Dr. Smith (Cardiologist) - Monday to Friday
('650e8400-e29b-41d4-a716-446655440011', 1, '09:00', '17:00', true),
('650e8400-e29b-41d4-a716-446655440011', 2, '09:00', '17:00', true),
('650e8400-e29b-41d4-a716-446655440011', 3, '09:00', '17:00', true),
('650e8400-e29b-41d4-a716-446655440011', 4, '09:00', '17:00', true),
('650e8400-e29b-41d4-a716-446655440011', 5, '09:00', '15:00', true),
-- Dr. Johnson (Dermatologist) - Tuesday to Saturday  
('650e8400-e29b-41d4-a716-446655440012', 2, '10:00', '18:00', true),
('650e8400-e29b-41d4-a716-446655440012', 3, '10:00', '18:00', true),
('650e8400-e29b-41d4-a716-446655440012', 4, '10:00', '18:00', true),
('650e8400-e29b-41d4-a716-446655440012', 5, '10:00', '18:00', true),
('650e8400-e29b-41d4-a716-446655440012', 6, '09:00', '14:00', true),
-- Dr. Brown (Pediatrician) - Monday to Friday
('650e8400-e29b-41d4-a716-446655440013', 1, '08:00', '16:00', true),
('650e8400-e29b-41d4-a716-446655440013', 2, '08:00', '16:00', true),
('650e8400-e29b-41d4-a716-446655440013', 3, '08:00', '16:00', true),
('650e8400-e29b-41d4-a716-446655440013', 4, '08:00', '16:00', true),
('650e8400-e29b-41d4-a716-446655440013', 5, '08:00', '14:00', true);

-- Doctor settings
INSERT INTO doctor_settings (doctor_id, timezone, buffer_time_minutes, default_consultation_type, allow_call_recording, auto_transcription, enable_file_sharing, max_consultation_time, require_prepayment, patient_notes_visibility, data_sync_enabled, allow_anonymous_stats, peer_review_allowed, encryption_enabled) VALUES
('650e8400-e29b-41d4-a716-446655440011', 'America/New_York', 15, 'video', true, true, true, 45, true, 'full', true, true, true, true),
('650e8400-e29b-41d4-a716-446655440012', 'America/Los_Angeles', 10, 'video', true, false, true, 30, true, 'summary', true, false, true, true),
('650e8400-e29b-41d4-a716-446655440013', 'America/Chicago', 20, 'in_person', false, false, true, 60, false, 'full', true, true, true, true);

-- =============================================
-- LAB PROFILES AND SETTINGS
-- =============================================

-- Labs
INSERT INTO labs (id, user_id, name, license_number, address_line1, address_line2, city, state, postal_code, website, description, services_offered, accreditations, operating_hours, rating, total_reviews) VALUES
('750e8400-e29b-41d4-a716-446655440021', '550e8400-e29b-41d4-a716-446655440021', 'MediLab Central', 'LAB123456789', '100 Health Plaza', 'Suite 200', 'New York', 'NY', '10001', 'https://medilabcentral.com', 'Full-service medical laboratory with state-of-the-art equipment and certified technicians.',
 '["Blood Chemistry", "Hematology", "Microbiology", "Immunology", "Molecular Diagnostics"]'::jsonb,
 '[{"type": "CAP", "issueDate": "2022-01-15", "expiryDate": "2024-01-15", "issuingBody": "College of American Pathologists"}, {"type": "CLIA", "issueDate": "2021-06-01", "expiryDate": "2025-06-01", "issuingBody": "Centers for Medicare & Medicaid Services"}]'::jsonb,
 '{"monday": {"open": "07:00", "close": "19:00", "isOpen": true}, "tuesday": {"open": "07:00", "close": "19:00", "isOpen": true}, "wednesday": {"open": "07:00", "close": "19:00", "isOpen": true}, "thursday": {"open": "07:00", "close": "19:00", "isOpen": true}, "friday": {"open": "07:00", "close": "19:00", "isOpen": true}, "saturday": {"open": "08:00", "close": "16:00", "isOpen": true}, "sunday": {"open": "09:00", "close": "14:00", "isOpen": true}}'::jsonb,
 4.7, 156),
('750e8400-e29b-41d4-a716-446655440022', '550e8400-e29b-41d4-a716-446655440022', 'QuickTest Labs', 'LAB987654321', '555 Medical Center Dr', '', 'Los Angeles', 'CA', '90210', 'https://quicktestlabs.com', 'Rapid testing laboratory specializing in urgent and same-day results.',
 '["Blood Chemistry", "Hematology", "Rapid Testing", "Drug Screening"]'::jsonb,
 '[{"type": "CAP", "issueDate": "2023-03-01", "expiryDate": "2025-03-01", "issuingBody": "College of American Pathologists"}]'::jsonb,
 '{"monday": {"open": "06:00", "close": "20:00", "isOpen": true}, "tuesday": {"open": "06:00", "close": "20:00", "isOpen": true}, "wednesday": {"open": "06:00", "close": "20:00", "isOpen": true}, "thursday": {"open": "06:00", "close": "20:00", "isOpen": true}, "friday": {"open": "06:00", "close": "20:00", "isOpen": true}, "saturday": {"open": "07:00", "close": "18:00", "isOpen": true}, "sunday": {"open": "08:00", "close": "16:00", "isOpen": true}}'::jsonb,
 4.4, 92);

-- Lab settings
INSERT INTO lab_settings (lab_id, result_delivery_format, default_turnaround_time, allow_urgent_tests, auto_send_results, require_doctor_approval, online_report_access, data_retention_period, allow_data_sharing, encrypt_results, allow_research_use, audit_trail_enabled) VALUES
('750e8400-e29b-41d4-a716-446655440021', 'both', 24, true, false, true, true, '7years', false, true, true, true),
('750e8400-e29b-41d4-a716-446655440022', 'digital', 12, true, true, false, true, '5years', true, true, false, true);

-- Lab equipment
INSERT INTO lab_equipment (lab_id, name, type, brand, model, serial_number, is_connected, status, last_sync, capabilities, auto_sync_enabled) VALUES
('750e8400-e29b-41d4-a716-446655440021', 'Chemistry Analyzer Pro', 'chemistry_analyzer', 'Abbott', 'Architect c4000', 'CHEM001', true, 'online', CURRENT_TIMESTAMP, '["basic_metabolic_panel", "comprehensive_metabolic_panel", "liver_function_tests"]'::jsonb, true),
('750e8400-e29b-41d4-a716-446655440021', 'Hematology Counter', 'hematology_analyzer', 'Sysmex', 'XN-1000', 'HEMA001', true, 'online', CURRENT_TIMESTAMP, '["complete_blood_count", "differential_count", "reticulocyte_count"]'::jsonb, true),
('750e8400-e29b-41d4-a716-446655440021', 'PCR Machine', 'pcr_machine', 'Applied Biosystems', 'QuantStudio 5', 'PCR001', false, 'maintenance', CURRENT_TIMESTAMP - INTERVAL '2 days', '["covid_testing", "flu_testing", "genetic_testing"]'::jsonb, false),
('750e8400-e29b-41d4-a716-446655440022', 'Rapid Chemistry Unit', 'chemistry_analyzer', 'Piccolo Xpress', 'Point-of-Care', 'RAPID001', true, 'online', CURRENT_TIMESTAMP, '["basic_metabolic_panel", "cardiac_markers"]'::jsonb, true);

-- =============================================
-- ADMIN PROFILES
-- =============================================

-- Admins
INSERT INTO admins (id, user_id, first_name, last_name, role, department, permissions, ip_whitelist) VALUES
('850e8400-e29b-41d4-a716-446655440031', '550e8400-e29b-41d4-a716-446655440031', 'Alice', 'Administrator', 'System Administrator', 'IT Operations', '["user_management", "system_settings", "integrations", "security", "audit_logs"]'::jsonb, '["192.168.1.0/24", "10.0.0.0/8"]'::jsonb),
('850e8400-e29b-41d4-a716-446655440032', '550e8400-e29b-41d4-a716-446655440032', 'Bob', 'Support', 'Support Administrator', 'Customer Support', '["user_support", "appointment_management", "payment_support"]'::jsonb, '[]'::jsonb);

-- =============================================
-- SYSTEM INTEGRATIONS
-- =============================================

-- Sample system integrations
INSERT INTO system_integrations (name, type, provider, config, is_connected, last_sync_at, sync_status, capabilities) VALUES
('Google Analytics', 'analytics', 'Google', '{"tracking_id": "GA-XXXXXXXX", "enhanced_ecommerce": true}'::jsonb, true, CURRENT_TIMESTAMP, 'idle', '["user_tracking", "conversion_analytics", "health_metrics", "real_time_data"]'::jsonb),
('Stripe Payment Gateway', 'payment', 'Stripe', '{"publishable_key": "pk_test_xxx", "webhook_enabled": true}'::jsonb, true, CURRENT_TIMESTAMP - INTERVAL '5 minutes', 'idle', '["payment_processing", "subscription_billing", "refund_management", "webhook_notifications"]'::jsonb),
('Twilio SMS API', 'messaging', 'Twilio', '{"account_sid": "ACxxxxxx", "phone_number": "+1-555-TWILIO"}'::jsonb, true, CURRENT_TIMESTAMP - INTERVAL '10 minutes', 'idle', '["sms_notifications", "voice_calls", "verification_codes", "bulk_messaging"]'::jsonb),
('AWS S3 Storage', 'storage', 'Amazon', '{"bucket_name": "medicare-app-storage", "region": "us-east-1"}'::jsonb, false, NULL, 'idle', '["file_storage", "backup", "cdn", "encryption"]'::jsonb),
('Epic EHR', 'ehr', 'Epic Systems', '{"sandbox_mode": true, "api_version": "R4"}'::jsonb, false, NULL, 'idle', '["patient_records", "appointment_sync", "medication_history"]'::jsonb);

-- =============================================
-- SAMPLE LAB TESTS
-- =============================================

-- Sample lab tests
INSERT INTO lab_tests (category_id, name, code, description, normal_range, preparation_instructions, sample_type, turnaround_time_hours, price) 
SELECT 
    (SELECT id FROM lab_test_categories WHERE name = 'Blood Chemistry'),
    'Complete Blood Count',
    'CBC',
    'Measures different components of blood including red blood cells, white blood cells, and platelets',
    'RBC: 4.5-5.5 M/uL, WBC: 4.0-11.0 K/uL, Platelets: 150-450 K/uL',
    'No special preparation required',
    'Blood',
    4,
    45.00
UNION ALL SELECT
    (SELECT id FROM lab_test_categories WHERE name = 'Blood Chemistry'),
    'Basic Metabolic Panel',
    'BMP',
    'Tests kidney function, blood sugar, and electrolyte balance',
    'Glucose: 70-99 mg/dL, Creatinine: 0.6-1.2 mg/dL',
    'Fasting for 8-12 hours required',
    'Blood',
    6,
    35.00
UNION ALL SELECT
    (SELECT id FROM lab_test_categories WHERE name = 'Blood Chemistry'),
    'Lipid Panel',
    'LIPID',
    'Measures cholesterol and triglyceride levels',
    'Total Cholesterol: <200 mg/dL, LDL: <100 mg/dL, HDL: >40 mg/dL',
    'Fasting for 9-12 hours required',
    'Blood',
    8,
    55.00;

-- =============================================
-- SAMPLE APPOINTMENTS
-- =============================================

-- Sample appointments
INSERT INTO appointments (patient_id, doctor_id, appointment_type, status, scheduled_at, duration_minutes, reason, fee, payment_status) VALUES
('550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440011', 'video', 'completed', CURRENT_TIMESTAMP - INTERVAL '2 days', 45, 'Chest pain evaluation', 150.00, 'paid'),
('550e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440012', 'video', 'scheduled', CURRENT_TIMESTAMP + INTERVAL '3 days', 30, 'Skin rash consultation', 120.00, 'pending'),
('550e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440013', 'in-person', 'confirmed', CURRENT_TIMESTAMP + INTERVAL '1 day', 60, 'Pediatric checkup', 100.00, 'paid'),
('550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440012', 'video', 'cancelled', CURRENT_TIMESTAMP - INTERVAL '1 day', 30, 'Mole examination', 120.00, 'refunded');

-- =============================================
-- SAMPLE LAB ORDERS
-- =============================================

-- Sample lab test orders
INSERT INTO lab_test_orders (patient_id, doctor_id, lab_id, order_number, status, priority, total_amount, payment_status, sample_collection_date, expected_completion_date) VALUES
('550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440011', '750e8400-e29b-41d4-a716-446655440021', 'ORD-2024-001', 'completed', 'normal', 135.00, 'paid', CURRENT_DATE - 3, CURRENT_DATE - 2),
('550e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440012', '750e8400-e29b-41d4-a716-446655440021', 'ORD-2024-002', 'processing', 'urgent', 45.00, 'paid', CURRENT_DATE, CURRENT_DATE + 1),
('550e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440013', '750e8400-e29b-41d4-a716-446655440022', 'ORD-2024-003', 'pending', 'normal', 35.00, 'pending', NULL, NULL);

-- =============================================
-- SAMPLE REVIEWS
-- =============================================

-- Sample reviews for doctors
INSERT INTO reviews (reviewer_id, reviewee_id, reviewee_type, rating, title, comment, is_verified, is_published) VALUES
('550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440011', 'doctor', 5, 'Excellent cardiologist!', 'Dr. Smith was very thorough and explained everything clearly. Highly recommend!', true, true),
('550e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440011', 'doctor', 5, 'Professional and caring', 'Great bedside manner and very knowledgeable. The video consultation worked perfectly.', true, true),
('550e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440013', 'doctor', 5, 'Best pediatrician!', 'Dr. Brown is amazing with children. My son felt comfortable during the entire visit.', true, true),
('550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440021', 'lab', 5, 'Fast and accurate', 'Got my results quickly and everything was explained well. Great lab service!', true, true),
('550e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440021', 'lab', 4, 'Good service', 'Professional staff and clean facility. Results took a bit longer than expected but overall good.', true, true);

-- =============================================
-- SAMPLE NOTIFICATIONS
-- =============================================

-- Sample notifications
INSERT INTO notifications (user_id, notification_type, title, message, is_read) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'appointment', 'Upcoming Appointment Reminder', 'You have an appointment with Dr. Smith tomorrow at 2:00 PM', false),
('550e8400-e29b-41d4-a716-446655440002', 'system', 'Lab Results Ready', 'Your lab results from MediLab Central are now available', false),
('550e8400-e29b-41d4-a716-446655440011', 'appointment', 'New Appointment Booked', 'New appointment booked by John Smith for March 20th', true),
('550e8400-e29b-41d4-a716-446655440021', 'system', 'Equipment Maintenance Due', 'PCR Machine requires maintenance within 7 days', false);

-- =============================================
-- SAMPLE NOTIFICATION PREFERENCES
-- =============================================

-- Sample notification preferences
INSERT INTO notification_preferences (user_id, type, email_enabled, sms_enabled, push_enabled) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'appointment_reminder', true, true, true),
('550e8400-e29b-41d4-a716-446655440001', 'lab_results', true, false, true),
('550e8400-e29b-41d4-a716-446655440001', 'payment_confirmation', true, false, false),
('550e8400-e29b-41d4-a716-446655440011', 'appointment_booked', true, true, true),
('550e8400-e29b-41d4-a716-446655440011', 'appointment_cancelled', true, true, false),
('550e8400-e29b-41d4-a716-446655440021', 'test_order_received', true, false, true),
('550e8400-e29b-41d4-a716-446655440021', 'equipment_maintenance', true, true, true);

-- =============================================
-- SAMPLE MEDICAL DEVICE INTEGRATIONS
-- =============================================

-- Sample medical device integrations for doctors
INSERT INTO medical_device_integrations (doctor_id, device_type, brand, model, is_connected, last_sync, capabilities, auto_sync_enabled) VALUES
('650e8400-e29b-41d4-a716-446655440011', 'digital_stethoscope', 'Eko', 'Core 500', true, CURRENT_TIMESTAMP, '["heart_sound_recording", "murmur_detection", "ecg_integration"]'::jsonb, true),
('650e8400-e29b-41d4-a716-446655440011', 'blood_pressure_monitor', 'Omron', 'HeartGuide', true, CURRENT_TIMESTAMP - INTERVAL '15 minutes', '["automatic_readings", "data_sync", "trend_analysis"]'::jsonb, true),
('650e8400-e29b-41d4-a716-446655440012', 'dermatoscope', 'DermLite', 'DL5', false, NULL, '["skin_imaging", "mole_analysis", "photo_documentation"]'::jsonb, false),
('650e8400-e29b-41d4-a716-446655440013', 'otoscope', 'Welch Allyn', 'Digital MacroView', true, CURRENT_TIMESTAMP - INTERVAL '1 hour', '["ear_examination", "image_capture", "video_recording"]'::jsonb, false);

-- =============================================
-- SAMPLE PAYMENTS
-- =============================================

-- Sample payment methods
INSERT INTO payment_methods (user_id, type, provider, last_four, brand, expiry_month, expiry_year, is_default, is_active) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'card', 'stripe', '4242', 'Visa', 12, 2027, true, true),
('550e8400-e29b-41d4-a716-446655440002', 'card', 'stripe', '1234', 'Mastercard', 8, 2026, true, true),
('550e8400-e29b-41d4-a716-446655440003', 'digital_wallet', 'paypal', NULL, 'PayPal', NULL, NULL, true, true);

-- Sample payments (enhanced)
UPDATE payments SET 
    payment_method_id = (SELECT id FROM payment_methods WHERE user_id = '550e8400-e29b-41d4-a716-446655440001' LIMIT 1),
    payment_intent_id = 'pi_test_123456',
    provider_transaction_id = 'txn_test_123456',
    fees = 4.35
WHERE user_id = '550e8400-e29b-41d4-a716-446655440001' AND payment_status = 'completed';

-- =============================================
-- FINAL SAMPLE DATA SUMMARY
-- =============================================

-- This sample data includes:
-- ✅ 3 Patients with full profiles
-- ✅ 3 Doctors with specializations, schedules, and settings  
-- ✅ 2 Labs with equipment and settings
-- ✅ 2 Admins with different permission levels
-- ✅ System integrations (Google Analytics, Stripe, Twilio, AWS S3, Epic EHR)
-- ✅ Sample appointments with different statuses
-- ✅ Lab test orders and categories
-- ✅ Reviews and ratings for doctors and labs
-- ✅ Notifications and preferences
-- ✅ Medical device integrations
-- ✅ Payment methods and transactions
-- ✅ Security and compliance settings

-- Ready for development and testing!

-- Insert sample users
INSERT INTO users (id, email, password_hash, role, is_active, email_verified, phone) VALUES
-- Patients
('550e8400-e29b-41d4-a716-446655440001', 'john.doe@email.com', '$2b$10$hash1', 'patient', true, true, '+1234567890'),
('550e8400-e29b-41d4-a716-446655440002', 'jane.smith@email.com', '$2b$10$hash2', 'patient', true, true, '+1234567891'),
('550e8400-e29b-41d4-a716-446655440003', 'mike.johnson@email.com', '$2b$10$hash3', 'patient', true, true, '+1234567892'),

-- Doctors
('550e8400-e29b-41d4-a716-446655440004', 'sarah.wilson@hospital.com', '$2b$10$hash4', 'doctor', true, true, '+1234567893'),
('550e8400-e29b-41d4-a716-446655440005', 'michael.chen@clinic.com', '$2b$10$hash5', 'doctor', true, true, '+1234567894'),
('550e8400-e29b-41d4-a716-446655440006', 'jennifer.lee@pediatrics.com', '$2b$10$hash6', 'doctor', true, true, '+1234567895'),

-- Admin
('550e8400-e29b-41d4-a716-446655440007', 'admin@medicare.com', '$2b$10$hash7', 'admin', true, true, '+1234567896'),

-- Nurses
('550e8400-e29b-41d4-a716-446655440008', 'nurse.mary@hospital.com', '$2b$10$hash8', 'nurse', true, true, '+1234567897'),
('550e8400-e29b-41d4-a716-446655440009', 'nurse.david@clinic.com', '$2b$10$hash9', 'nurse', true, true, '+1234567898');

-- Insert user profiles
INSERT INTO user_profiles (user_id, first_name, last_name, date_of_birth, gender, address_street, address_city, address_state, address_zip_code, emergency_contact_name, emergency_contact_relationship, emergency_contact_phone, insurance_provider, insurance_policy_number) VALUES
-- Patient profiles
('550e8400-e29b-41d4-a716-446655440001', 'John', 'Doe', '1990-05-15', 'male', '123 Main St', 'New York', 'NY', '10001', 'Jane Doe', 'Wife', '+1234567891', 'Blue Cross Blue Shield', 'BC123456789'),
('550e8400-e29b-41d4-a716-446655440002', 'Jane', 'Smith', '1985-08-22', 'female', '456 Oak Ave', 'Los Angeles', 'CA', '90210', 'John Smith', 'Husband', '+1234567892', 'Aetna', 'AET987654321'),
('550e8400-e29b-41d4-a716-446655440003', 'Mike', 'Johnson', '1992-12-10', 'male', '789 Pine St', 'Chicago', 'IL', '60601', 'Sarah Johnson', 'Sister', '+1234567893', 'Cigna', 'CIG456789123'),

-- Doctor profiles
('550e8400-e29b-41d4-a716-446655440004', 'Sarah', 'Wilson', '1980-03-12', 'female', '321 Medical Dr', 'New York', 'NY', '10002', 'Robert Wilson', 'Husband', '+1234567894', 'Professional Medical', 'PM123456789'),
('550e8400-e29b-41d4-a716-446655440005', 'Michael', 'Chen', '1975-07-18', 'male', '654 Health Blvd', 'San Francisco', 'CA', '94102', 'Lisa Chen', 'Wife', '+1234567895', 'Physician Care', 'PC987654321'),
('550e8400-e29b-41d4-a716-446655440006', 'Jennifer', 'Lee', '1982-11-25', 'female', '987 Care Lane', 'Boston', 'MA', '02101', 'David Lee', 'Husband', '+1234567896', 'Doctor Shield', 'DS456789123'),

-- Admin profile
('550e8400-e29b-41d4-a716-446655440007', 'Admin', 'User', '1985-01-01', 'other', '100 Admin St', 'New York', 'NY', '10003', 'Emergency Contact', 'Contact', '+1234567897', 'Company Insurance', 'CI123456789'),

-- Nurse profiles
('550e8400-e29b-41d4-a716-446655440008', 'Mary', 'Nurse', '1988-04-14', 'female', '200 Care St', 'New York', 'NY', '10004', 'John Nurse', 'Husband', '+1234567898', 'Healthcare Plus', 'HP987654321'),
('550e8400-e29b-41d4-a716-446655440009', 'David', 'Nurse', '1990-09-30', 'male', '300 Health Ave', 'Los Angeles', 'CA', '90211', 'Mary Nurse', 'Wife', '+1234567899', 'Medical Care', 'MC456789123');

-- Insert doctor details
INSERT INTO doctors (user_id, license_number, specialties, years_of_experience, consultation_fee, is_verified, license_verified, face_verified, is_online, rating, review_count, languages, education, certifications, next_available) VALUES
('550e8400-e29b-41d4-a716-446655440004', 'MD123456', ARRAY['Cardiology'], 15, 150.00, true, true, true, true, 4.9, 127, ARRAY['English', 'Spanish'], 
 '[{"degree": "MD", "institution": "Harvard Medical School", "year": 2008}, {"degree": "Residency", "institution": "Johns Hopkins Hospital", "year": 2012}]'::jsonb,
 '[{"name": "Board Certified Cardiologist", "issuingBody": "American Board of Internal Medicine", "issueDate": "2012-06-01"}]'::jsonb,
 '2024-12-15 14:00:00'),

('550e8400-e29b-41d4-a716-446655440005', 'MD789012', ARRAY['Dermatology'], 12, 120.00, true, true, true, true, 4.8, 89, ARRAY['English', 'Mandarin'],
 '[{"degree": "MD", "institution": "Stanford Medical School", "year": 2011}, {"degree": "Residency", "institution": "UCSF Medical Center", "year": 2015}]'::jsonb,
 '[{"name": "Board Certified Dermatologist", "issuingBody": "American Board of Dermatology", "issueDate": "2015-07-01"}]'::jsonb,
 '2024-12-16 10:00:00'),

('550e8400-e29b-41d4-a716-446655440006', 'MD345678', ARRAY['Pediatrics'], 10, 100.00, true, true, false, false, 4.7, 156, ARRAY['English', 'Korean'],
 '[{"degree": "MD", "institution": "Yale Medical School", "year": 2013}, {"degree": "Residency", "institution": "Boston Children\'s Hospital", "year": 2017}]'::jsonb,
 '[{"name": "Board Certified Pediatrician", "issuingBody": "American Board of Pediatrics", "issueDate": "2017-08-01"}]'::jsonb,
 '2024-12-20 15:00:00');

-- Insert sample appointments
INSERT INTO appointments (patient_id, doctor_id, appointment_type, status, scheduled_at, symptoms, reason, fee, payment_status) VALUES
('550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440004', 'video', 'scheduled', '2024-12-15 14:30:00', 'Chest pain and shortness of breath', 'routine-checkup', 150.00, 'paid'),
('550e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440005', 'phone', 'scheduled', '2024-12-16 10:00:00', 'Skin rash on arms', 'new-symptoms', 120.00, 'pending'),
('550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440006', 'video', 'completed', '2024-12-10 09:00:00', 'Child fever and cough', 'follow-up', 100.00, 'paid'),
('550e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440004', 'chat', 'completed', '2024-12-08 16:00:00', 'High blood pressure concerns', 'routine-checkup', 150.00, 'paid');

-- Insert sample medications
INSERT INTO medications (patient_id, prescribed_by, medication_name, dosage, frequency, total_pills, remaining_pills, start_date, end_date, next_refill_date, instructions, is_active) VALUES
('550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440004', 'Lisinopril', '10mg', 'Once daily', 30, 15, '2024-11-15', '2024-12-15', '2024-12-15', 'Take with food in the morning', true),
('550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440004', 'Metformin', '500mg', 'Twice daily', 60, 8, '2024-11-10', '2024-12-10', '2024-12-10', 'Take with meals', true),
('550e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440005', 'Hydrocortisone Cream', '1%', 'Apply twice daily', 1, 1, '2024-12-01', '2024-12-31', NULL, 'Apply thin layer to affected area', true);

-- Insert sample smart devices
INSERT INTO smart_devices (patient_id, device_type, brand, model, is_connected, last_sync, battery_level) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'heart-rate', 'Apple', 'Watch Series 9', true, '2024-12-14 10:00:00', 85),
('550e8400-e29b-41d4-a716-446655440001', 'blood-pressure', 'Omron', 'BP Monitor 7600T', true, '2024-12-14 09:00:00', 92),
('550e8400-e29b-41d4-a716-446655440001', 'weight', 'Fitbit', 'Aria Scale', false, '2024-12-12 08:00:00', 0),
('550e8400-e29b-41d4-a716-446655440001', 'glucose', 'Freestyle', 'Libre CGM', true, '2024-12-14 09:45:00', 78);

-- Insert sample device readings
INSERT INTO device_readings (device_id, reading_value, reading_unit, reading_timestamp) VALUES
-- Heart rate readings
((SELECT id FROM smart_devices WHERE device_type = 'heart-rate' AND patient_id = '550e8400-e29b-41d4-a716-446655440001'), 72, 'bpm', '2024-12-14 10:00:00'),
((SELECT id FROM smart_devices WHERE device_type = 'heart-rate' AND patient_id = '550e8400-e29b-41d4-a716-446655440001'), 68, 'bpm', '2024-12-14 08:00:00'),

-- Blood pressure readings
((SELECT id FROM smart_devices WHERE device_type = 'blood-pressure' AND patient_id = '550e8400-e29b-41d4-a716-446655440001'), 120, 'mmHg', '2024-12-14 09:00:00'),
((SELECT id FROM smart_devices WHERE device_type = 'blood-pressure' AND patient_id = '550e8400-e29b-41d4-a716-446655440001'), 80, 'mmHg', '2024-12-14 09:00:00'),

-- Glucose readings
((SELECT id FROM smart_devices WHERE device_type = 'glucose' AND patient_id = '550e8400-e29b-41d4-a716-446655440001'), 95, 'mg/dL', '2024-12-14 09:45:00'),
((SELECT id FROM smart_devices WHERE device_type = 'glucose' AND patient_id = '550e8400-e29b-41d4-a716-446655440001'), 88, 'mg/dL', '2024-12-14 07:00:00');

-- Insert sample notifications
INSERT INTO notifications (user_id, notification_type, title, message, is_read) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'appointment', 'Upcoming Appointment', 'You have an appointment with Dr. Sarah Wilson today at 2:30 PM', false),
('550e8400-e29b-41d4-a716-446655440001', 'prescription', 'Medication Refill Reminder', 'Your Metformin prescription is running low. Only 8 pills remaining.', false),
('550e8400-e29b-41d4-a716-446655440001', 'system', 'Profile Update', 'Please complete your profile to access all features', true),
('550e8400-e29b-41d4-a716-446655440002', 'appointment', 'Appointment Confirmed', 'Your appointment with Dr. Michael Chen has been confirmed for tomorrow at 10:00 AM', false),
('550e8400-e29b-41d4-a716-446655440002', 'payment', 'Payment Pending', 'Payment of $120 is pending for your upcoming appointment', false);

-- Insert sample payments
INSERT INTO payments (user_id, appointment_id, amount, payment_method, payment_status, transaction_id, description) VALUES
('550e8400-e29b-41d4-a716-446655440001', (SELECT id FROM appointments WHERE patient_id = '550e8400-e29b-41d4-a716-446655440001' AND doctor_id = '550e8400-e29b-41d4-a716-446655440004' LIMIT 1), 150.00, 'card', 'completed', 'TXN123456789', 'Video consultation with Dr. Sarah Wilson'),
('550e8400-e29b-41d4-a716-446655440003', (SELECT id FROM appointments WHERE patient_id = '550e8400-e29b-41d4-a716-446655440003' LIMIT 1), 150.00, 'insurance', 'completed', 'TXN987654321', 'Chat consultation with Dr. Sarah Wilson');

-- AceMyLevels Storage Buckets & Access Policies
-- Creates 7 dedicated buckets:
--   Public:  brand-assets, diagrams, note-images, educational-resources, downloadable-notes, user-avatars
--   Private: lecture-pdfs (accessible only to staff or via server-signed URLs)

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('brand-assets', 'brand-assets', TRUE, 5242880, ARRAY['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml']),
  ('lecture-pdfs', 'lecture-pdfs', FALSE, 52428800, ARRAY['application/pdf']),
  ('diagrams', 'diagrams', TRUE, 10485760, ARRAY['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml']),
  ('note-images', 'note-images', TRUE, 10485760, ARRAY['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml']),
  ('educational-resources', 'educational-resources', TRUE, 26214400, ARRAY['application/pdf', 'image/png', 'image/jpeg', 'image/webp']),
  ('downloadable-notes', 'downloadable-notes', TRUE, 26214400, ARRAY['application/pdf']),
  ('user-avatars', 'user-avatars', TRUE, 2097152, ARRAY['image/png', 'image/jpeg', 'image/webp'])
ON CONFLICT (id) DO NOTHING;

-- Public read for approved public buckets
CREATE POLICY "public_read_approved_buckets"
ON storage.objects FOR SELECT
USING (
  bucket_id IN ('brand-assets', 'diagrams', 'note-images', 'educational-resources', 'downloadable-notes', 'user-avatars')
);

-- Staff can upload/update/delete in all educational & brand buckets
CREATE POLICY "staff_manage_educational_storage"
ON storage.objects FOR ALL
USING (
  bucket_id IN ('brand-assets', 'lecture-pdfs', 'diagrams', 'note-images', 'educational-resources', 'downloadable-notes')
  AND public.is_staff()
)
WITH CHECK (
  bucket_id IN ('brand-assets', 'lecture-pdfs', 'diagrams', 'note-images', 'educational-resources', 'downloadable-notes')
  AND public.is_staff()
);

-- Authenticated users can upload/manage their own avatar under user-avatars/<user_id>/*
CREATE POLICY "users_manage_own_avatar"
ON storage.objects FOR ALL
USING (
  bucket_id = 'user-avatars'
  AND auth.uid()::TEXT = (storage.foldername(name))[1]
)
WITH CHECK (
  bucket_id = 'user-avatars'
  AND auth.uid()::TEXT = (storage.foldername(name))[1]
);

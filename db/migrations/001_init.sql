-- Shared helpers used by later migrations.

-- Keeps an `updated_at` column current. Attach per table with:
--   CREATE TRIGGER note_set_updated_at BEFORE UPDATE ON note
--     FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE OR REPLACE FUNCTION set_updated_at() RETURNS trigger AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

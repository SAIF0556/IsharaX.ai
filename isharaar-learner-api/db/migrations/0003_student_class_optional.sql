-- The mobile app learns a learner's class and medium only at its last, skippable onboarding step, and only
-- knows "under 18" or "18 or older". Both facts are still welcome when they are known.
alter table students
  alter column study_class drop not null,
  alter column medium drop not null;

alter table students drop constraint students_age_band_check;
alter table students add constraint students_age_band_check
  check (age_band in ('under_18', 'under_10', '10_12', '13_15', '16_17', '18_plus'));

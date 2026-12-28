UPDATE line_progress
SET phrase_id = 'gan-ai-gan-zuo:' || phrase_id
WHERE phrase_id NOT LIKE '%:%';

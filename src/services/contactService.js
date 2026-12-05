import { supabase } from '../lib/supabase';

export const submitContactMessage = async (formData) => {
  if (!supabase) {
    // Fallback simulation if Supabase is unconfigured
    console.warn('Supabase client not initialized. Simulating successful local submission.');
    return { success: true, simulated: true };
  }

  try {
    const { data, error } = await supabase
      .from('contact_messages')
      .insert([
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim()
        }
      ])
      .select();

    if (error) throw error;
    return { success: true, data };
  } catch (err) {
    console.error('Error submitting contact message:', err.message);
    return { success: false, error: err.message };
  }
};
import { useState, useEffect, useCallback } from 'react';
import { habitsApi } from '../api';
import toast from 'react-hot-toast';

export function useHabits() {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchHabits = useCallback(async () => {
    try {
      setLoading(true);
      const res = await habitsApi.getAll(false);
      setHabits(res.data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load habits');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchHabits(); }, [fetchHabits]);

  const createHabit = async (data) => {
    try {
      const res = await habitsApi.create(data);
      setHabits((prev) => [res.data, ...prev]);
      toast.success('Habit sparked! 🔥');
      return res.data;
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to create habit');
      throw err;
    }
  };

  const updateHabit = async (id, data) => {
    try {
      const res = await habitsApi.update(id, data);
      setHabits((prev) => prev.map((h) => (h._id === id ? res.data : h)));
      toast.success('Habit updated');
      return res.data;
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to update habit');
      throw err;
    }
  };

  const deleteHabit = async (id) => {
    try {
      await habitsApi.delete(id);
      setHabits((prev) => prev.filter((h) => h._id !== id));
      toast.success('Habit removed');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to delete habit');
      throw err;
    }
  };

  const toggleHabit = async (id, date) => {
    try {
      const res = await habitsApi.toggle(id, date);
      setHabits((prev) => prev.map((h) => (h._id === id ? res.data : h)));
      return res.data;
    } catch (err) {
      toast.error('Failed to toggle habit');
      throw err;
    }
  };

  return { habits, loading, error, fetchHabits, createHabit, updateHabit, deleteHabit, toggleHabit };
}

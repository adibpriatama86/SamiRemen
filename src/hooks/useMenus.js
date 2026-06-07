import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

/**
 * Fetches all menus from Supabase.
 * Returns { menus, loading, error, refetch }.
 */
export function useMenus() {
  const [menus,   setMenus]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  const fetchMenus = useCallback(async () => {
    setLoading(true);
    setError(null);
    const { data, error } = await supabase
      .from('menus')
      .select('*')
      .order('category')
      .order('name');
    if (error) {
      setError(error.message);
    } else {
      setMenus(data ?? []);
    }
    setLoading(false);
  }, []);

  useEffect(() => { fetchMenus(); }, [fetchMenus]);

  return { menus, loading, error, refetch: fetchMenus };
}

/**
 * Fetches all orders from Supabase (admin only).
 * Returns { orders, loading, error, refetch }.
 */
export function useOrders() {
  const [orders,  setOrders]  = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    setError(null);
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) {
      setError(error.message);
    } else {
      setOrders(data ?? []);
    }
    setLoading(false);
  }, []);

  useEffect(() => { fetchOrders(); }, [fetchOrders]);

  return { orders, loading, error, refetch: fetchOrders };
}

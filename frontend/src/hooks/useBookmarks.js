import { getAuthToken } from '../utils/authStorage';
import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';

export function useBookmarks() {
  const { apiUrl, user } = useAuth();
  const [savedKeys, setSavedKeys] = useState(new Set());
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchBookmarks = useCallback(async () => {
    const token = getAuthToken();
    if (!token || !user) return;
    setLoading(true);
    try {
      const res = await fetch(`${apiUrl}/bookmarks`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success && Array.isArray(data.bookmarks)) {
        setBookmarks(data.bookmarks);
        setSavedKeys(new Set(data.bookmarks.map(b => b.itemKey)));
      }
    } catch (err) {
      console.error('Failed to fetch bookmarks:', err);
    } finally {
      setLoading(false);
    }
  }, [apiUrl, user]);

  useEffect(() => {
    fetchBookmarks();
  }, [fetchBookmarks]);

  const isBookmarked = useCallback((itemKey) => savedKeys.has(itemKey), [savedKeys]);

  const toggleBookmark = useCallback(async (item) => {
    const token = getAuthToken();
    if (!token || !item?.itemKey) return false;

    try {
      const res = await fetch(`${apiUrl}/bookmarks/toggle`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(item)
      });
      const data = await res.json();
      if (data.success) {
        setSavedKeys(prev => {
          const next = new Set(prev);
          if (data.bookmarked) next.add(item.itemKey);
          else next.delete(item.itemKey);
          return next;
        });
        if (data.bookmarked && data.bookmark) {
          setBookmarks(prev => [data.bookmark, ...prev.filter(b => b.itemKey !== item.itemKey)]);
        } else {
          setBookmarks(prev => prev.filter(b => b.itemKey !== item.itemKey));
        }
        return data.bookmarked;
      }
    } catch (err) {
      console.error('Bookmark toggle failed:', err);
    }
    return savedKeys.has(item.itemKey);
  }, [apiUrl, savedKeys]);

  const removeBookmark = useCallback(async (id, itemKey) => {
    const token = getAuthToken();
    if (!token) return;
    try {
      const res = await fetch(`${apiUrl}/bookmarks/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        setBookmarks(prev => prev.filter(b => b._id !== id));
        if (itemKey) {
          setSavedKeys(prev => {
            const next = new Set(prev);
            next.delete(itemKey);
            return next;
          });
        }
      }
    } catch (err) {
      console.error('Remove bookmark failed:', err);
    }
  }, [apiUrl]);

  return {
    bookmarks,
    loading,
    isBookmarked,
    toggleBookmark,
    removeBookmark,
    refreshBookmarks: fetchBookmarks
  };
}

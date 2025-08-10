import { format, formatDistanceToNow, isToday, isTomorrow, isYesterday } from 'date-fns';

export const formatDate = (timestamp: number, formatString: string = 'MMM dd, yyyy'): string => {
  return format(new Date(timestamp * 1000), formatString);
};

export const formatTime = (timestamp: number, formatString: string = 'HH:mm'): string => {
  return format(new Date(timestamp * 1000), formatString);
};

export const formatDateTime = (timestamp: number, formatString: string = 'MMM dd, yyyy HH:mm'): string => {
  return format(new Date(timestamp * 1000), formatString);
};

export const getRelativeDate = (timestamp: number): string => {
  const date = new Date(timestamp * 1000);
  
  if (isToday(date)) return 'Today';
  if (isTomorrow(date)) return 'Tomorrow';
  if (isYesterday(date)) return 'Yesterday';
  
  return formatDate(timestamp, 'EEEE, MMM dd');
};

export const formatTimeAgo = (timestamp: number): string => {
  return formatDistanceToNow(new Date(timestamp * 1000), { addSuffix: true });
}; 
export const formatDate = date => {
  return date
    .toLocaleDateString('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: 'numeric',
    })
    .replace(/\//g, '-');
};

export const formatTime = time => {
  return time.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

export const formatDetailDate = dateString => {
  if (!dateString) return '';

  const [datePart] = dateString.split(' ');
  const [year, month, day] = datePart.split('-');

  return `${month}/${day}/${year}`;
};

export const formatDetailTime = timeString => {
  if (!timeString) return '';

  const [hours, minutes, seconds] = timeString.split(':');
  const date = new Date();
  date.setHours(
    parseInt(hours, 10),
    parseInt(minutes, 10),
    parseInt(seconds, 10),
  );

  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

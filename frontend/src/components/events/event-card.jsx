import BaseEventCard from '../EventCard';

const normalizePrice = (price) => {
  if (typeof price === 'number') return price;
  if (typeof price !== 'string') return 0;
  if (price.toLowerCase().includes('free')) return 0;
  const numeric = Number(price.replace(/[^\d.]/g, ''));
  return Number.isNaN(numeric) ? 0 : numeric;
};

const normalizeDate = (date) => {
  if (!date) return new Date().toISOString();
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime()) ? new Date().toISOString() : parsed.toISOString();
};

export const EventCard = ({
  event,
  id,
  _id,
  title,
  image,
  category,
  date,
  location,
  city,
  price,
  views,
  ...rest
}) => {
  const normalizedEvent = event || {
    _id: id || _id || '',
    title: title || '',
    image: image || '',
    category: category || 'Other',
    date: normalizeDate(date),
    city: city || location || '',
    price: normalizePrice(price),
    views: views || 0,
  };

  return <BaseEventCard event={normalizedEvent} {...rest} />;
};

export default EventCard;



export function timeAgo(timestamp: string) {
  const now = new Date();
  const time = new Date(timestamp);
  const diff = now.getTime() - time.getTime(); // millisecond difference

  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (seconds < 60) return `${seconds} วินาทีที่แล้ว`;
  if (minutes < 60) return `${minutes} นาทีที่แล้ว`;
  if (hours < 24) return `${hours} ชั่วโมงที่แล้ว`;
  if (days < 7) return `${days} วันที่แล้ว`;

const datePart = time.toLocaleDateString("th-TH", {
  year: "numeric",
  month: "long",
  day: "numeric",
});
const timePart = time.toLocaleTimeString("th-TH", {
  hour: "2-digit",
  minute: "2-digit",
});

  return `${datePart} เวลา ${timePart} น.`;
}
export default function IssuuEmbed({
  user = 'alignmaguo',
  doc = 'revival',
  title = 'Align Magazine',
  className = '',
}) {
  return (
    <div className={`w-full overflow-hidden rounded-[6px] bg-black ${className}`}>
      <iframe
        title={title}
        src={`https://e.issuu.com/embed.html?d=${doc}&u=${user}&hideIssuuLogo=true&showShareButton=true`}
        className="h-[85vh] min-h-[520px] w-full border-0"
        allowFullScreen
        loading="lazy"
      />
    </div>
  );
}
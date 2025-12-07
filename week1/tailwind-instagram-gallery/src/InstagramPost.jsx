export default function InstagramPost() {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg shadow overflow-hidden">
      <div className="flex items-center p-3 gap-3">
        <img src="https://i.pravatar.cc/40" className="w-10 h-10 rounded-full" />
        <span className="font-semibold">john_doe</span>
      </div>

      <img
        src="https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg"
        className="w-full h-64 object-cover"
      />

      <div className="p-3 space-y-2">
        <p className="font-semibold">❤️ 1,248 likes</p>
        <p><span className="font-semibold">john_doe</span> Loving this view!</p>
        <p className="text-sm text-gray-500">View all 12 comments</p>
      </div>
    </div>
  )
}
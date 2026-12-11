import { XMLParser } from 'fast-xml-parser'

const channelId = 'UC5_gA4TXhVwublMvPsSLH-w'

export async function latestYouTubeVideos(): Promise<{ id: string; title: string; url: string }[] | null> {
  try {
    const response = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(5000) })
    if (!response.ok) return null
    const xml = await response.text()
    const feed = new XMLParser().parse(xml)?.feed
    if (!feed) return null
    const entries = feed.entry ? (Array.isArray(feed.entry) ? feed.entry : [feed.entry]) : []
    return entries.flatMap((entry: Record<string, unknown>) => {
      const id = entry['yt:videoId']
      const title = entry.title
      if (typeof id !== 'string' || !/^[a-zA-Z0-9_-]{11}$/.test(id) || typeof title !== 'string') return []
      return [{ id, title, url: `https://www.youtube.com/watch?v=${id}` }]
    }).slice(0, 4)
  } catch {
    return null
  }
}

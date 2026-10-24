// Rebuilds the unfiltered liveChat/messages payload YouTube sends for a live chat event, so the
// "Raw Data" pull value of a test trigger has the same shape as it does on a real stream.
// The envelope (kind / id / snippet / authorDetails) is taken from captured live payloads.
// Note that YouTube returns the channel URL over http, not https.
function buildYouTubeRawData(pullData, type, options) {
  const opts = options || {};
  const snippetExtras = opts.snippet || {};
  const authorExtras = opts.author || {};
  const snippet = {
    type,
    liveChatId: opts.chatId || 'e5LT2xEURi9BQzf2rLe5eB3325081929219850',
    authorChannelId: pullData.user_id,
    publishedAt: new Date().toISOString(),
    hasDisplayContent: true,
  };
  Object.keys(snippetExtras).forEach((key) => { snippet[key] = snippetExtras[key]; });

  const authorDetails = {
    channelId: pullData.user_id,
    channelUrl: `http://www.youtube.com/channel/${pullData.user_id}`,
    displayName: pullData.display_name,
    profileImageUrl: pullData.picture_url,
    isVerified: false,
    isChatOwner: false,
    isChatSponsor: false,
    isChatModerator: false,
  };
  Object.keys(authorExtras).forEach((key) => { authorDetails[key] = authorExtras[key]; });

  return {
    kind: 'youtube#liveChatMessage',
    etag: generateYouTubeTestId(),
    id: opts.messageId || generateYouTubeTestId(),
    snippet,
    authorDetails,
  };
}

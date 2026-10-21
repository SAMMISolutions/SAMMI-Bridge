function ytLiveTestJewels(pullData) {
  const jewels = parseInt(document.getElementById('YTLiveJewelsAmount').value, 10) || 100;
  const giftName = document.getElementById('YTLiveJewelsGiftName').value || 'YAY GIF';
  const messageId = generateYouTubeTestId();
  const chatId = 'e5LT2xEURi9BQzf2rLe5eB3325081929219850';
  // mirrors the "giftDetails" object YouTube sends on a real giftEvent, so "gift_details"
  // can be dumped in SAMMI exactly like the live payload
  const giftDetails = {
    giftName,
    jewelsAmount: jewels,
    giftUrl: 'https://www.gstatic.com/youtube/img/pdg/gift/assets/gold_coin_v2_320x320.png',
    altText: giftName,
    language: 'en_US',
    hasVisualEffect: true,
    comboCount: 1,
    giftDuration: '5s',
  };
  // "raw_data" is the unfiltered API payload, rebuilt here in the exact shape the
  // liveChat/messages endpoint returns for a giftEvent
  const rawData = {
    kind: 'youtube#liveChatMessage',
    id: messageId,
    snippet: {
      type: 'giftEvent',
      liveChatId: chatId,
      authorChannelId: pullData.user_id,
      publishedAt: new Date().toISOString(),
      hasDisplayContent: true,
      displayMessage: giftName,
      giftDetails,
    },
    authorDetails: {
      channelId: pullData.user_id,
      channelUrl: `https://www.youtube.com/channel/${pullData.user_id}`,
      displayName: pullData.display_name,
      profileImageUrl: pullData.picture_url,
      isVerified: false,
      isChatOwner: false,
      isChatSponsor: true,
      isChatModerator: false,
    },
  };
  pullData.addvalues({
    channel_url: `https://www.youtube.com/channel/${pullData.user_id}`,
    chat_id: chatId,
    message_id: messageId,
    jewels,
    gift_name: giftName,
    gift_url: giftDetails.giftUrl,
    has_visual_effect: giftDetails.hasVisualEffect,
    combo_count: giftDetails.comboCount,
    alt_text: giftDetails.altText,
    language: giftDetails.language,
    display_message: giftName,
    gift_duration: giftDetails.giftDuration,
    gift_duration_seconds: 5,
    gift_duration_nanos: 0,
    gift_details: giftDetails,
    raw_data: rawData,
  });
  sendTriggerToSAMMI(51, `YouTube Jewels [test trigger] triggered by ${pullData.display_name}`, { amount: jewels }, pullData);
}

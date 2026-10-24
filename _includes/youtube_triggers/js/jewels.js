function ytLiveTestJewels(pullData) {
  const jewels = parseInt(document.getElementById('YTLiveJewelsAmount').value, 10) || 100;
  const giftName = document.getElementById('YTLiveJewelsGiftName').value || 'YAY GIF';
  const messageId = generateYouTubeTestId();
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
  pullData.addvalues({
    channel_url: `https://www.youtube.com/channel/${pullData.user_id}`,
    chat_id: 'e5LT2xEURi9BQzf2rLe5eB3325081929219850',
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
    raw_data: buildYouTubeRawData(pullData, 'giftEvent', {
      messageId,
      snippet: {
        displayMessage: giftName,
        giftDetails,
      },
      author: { isChatSponsor: true },
    }),
  });
  sendTriggerToSAMMI(51, `YouTube Jewels [test trigger] triggered by ${pullData.display_name}`, { amount: jewels }, pullData);
}

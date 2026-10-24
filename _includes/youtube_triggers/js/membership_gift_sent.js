function ytLiveTestMembershipGiftSent(pullData) {
  const giftCount = parseInt(document.getElementById('YTLiveMembershipGiftCount').value, 10) || 5;
  const levelName = document.getElementById('YTLiveMembershipGiftLevel').value || 'Member';
  const messageId = generateYouTubeTestId();
  pullData.addvalues({
    channel_url: `https://www.youtube.com/channel/${pullData.user_id}`,
    chat_id: 'e5LT2xEURi9BQzf2rLe5eB3325081929219850',
    message_id: messageId,
    gift_count: giftCount,
    level_name: levelName,
    raw_data: buildYouTubeRawData(pullData, 'membershipGiftingEvent', {
      messageId,
      snippet: {
        displayMessage: `${pullData.display_name} gifted ${giftCount} ${levelName} membership`,
        membershipGiftingDetails: {
          giftMembershipsLevelName: levelName,
          giftMembershipsCount: giftCount,
        },
      },
    }),
  });
  sendTriggerToSAMMI(52, `YouTube Membership Gift Sent [test trigger] triggered by ${pullData.display_name}`, { amount: giftCount }, pullData);
}

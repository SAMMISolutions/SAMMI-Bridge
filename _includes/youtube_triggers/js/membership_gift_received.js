function ytLiveTestMembershipGiftReceived(pullData) {
  const levelName = document.getElementById('YTLiveMembershipReceivedLevel').value || 'Member';
  const gifterChannelId = 'UCgifter123456789';
  const associatedId = generateYouTubeTestId();
  const messageId = generateYouTubeTestId();
  pullData.addvalues({
    channel_url: `https://www.youtube.com/channel/${pullData.user_id}`,
    chat_id: 'e5LT2xEURi9BQzf2rLe5eB3325081929219850',
    message_id: messageId,
    level_name: levelName,
    gifter_channel_id: gifterChannelId,
    associated_gift_membership_message_id: associatedId,
    raw_data: buildYouTubeRawData(pullData, 'giftMembershipReceivedEvent', {
      messageId,
      snippet: {
        displayMessage: `${pullData.display_name} received a gift membership`,
        giftMembershipReceivedDetails: {
          memberLevelName: levelName,
          gifterChannelId,
          associatedMembershipGiftingMessageId: associatedId,
        },
      },
      author: { isChatSponsor: true },
    }),
  });
  sendTriggerToSAMMI(56, `YouTube Membership Gift Received [test trigger] triggered for ${pullData.display_name}`, {}, pullData);
}

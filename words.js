// 每行一个词条。星号标出例句里需要强调的部分，最后一栏可指定缩写、句型的朗读方式。
const vocabulary = [
  ['邮箱界面', [
    ['Compose', 'kəmˈpəʊz', 'v.', '撰写，写邮件', 'Click *Compose* to start a new email.', '点击“撰写”，开始写一封新邮件。'],
    ['Inbox', 'ˈɪnbɒks', 'n.', '收件箱', 'The invitation is in my *inbox*.', '邀请函在我的收件箱里。'],
    ['Outbox', 'ˈaʊtbɒks', 'n.', '发件箱，待发件箱', 'The email is still in my *outbox*.', '这封邮件还在我的发件箱里，尚未发出。'],

    ['Drafts', 'drɑːfts', 'n.', '草稿箱', 'Check *Drafts* for your unfinished email.', '到草稿箱里找找那封还没写完的邮件。'],
    ['Sent', 'sent', 'adj.', '已发送', 'Open *Sent* to see the email you sent yesterday.', '打开“已发送”，查看你昨天发出的邮件。'],
    ['Scheduled', 'ˈʃedjuːld', 'adj.', '已安排定时发送', 'You can change the time of a *scheduled* email.', '你可以更改定时邮件的发送时间。'],

    ['Starred', 'stɑːd', 'adj.', '已加星标的', 'I keep my *starred* emails close at hand.', '我把加了星标的邮件放在方便查找的地方。'],
    ['Snoozed', 'snuːzd', 'adj.', '已延后提醒的', 'The *snoozed* email will return tomorrow.', '这封延后提醒的邮件明天会重新出现。'],
    ['Important', 'ɪmˈpɔːtənt', 'adj.', '重要的', 'Please mark this message as *important*.', '请将这封邮件标为重要邮件。'],

    ['All Mail', 'ɔːl meɪl', 'n.', '所有邮件', 'Look in *All Mail* for archived messages.', '在“所有邮件”中查找已归档的邮件。'],
    ['Archive', 'ˈɑːkaɪv', 'v.', '归档', 'You can *archive* an email without deleting it.', '你可以将邮件归档，而不用删除它。'],
    ['Spam', 'spæm', 'n.', '垃圾邮件', 'The confirmation email went to *spam*.', '确认邮件被分到了垃圾邮件中。'],

    ['Trash', 'træʃ', 'n.', '垃圾箱，废纸篓（美式）', 'I moved the old email to *Trash*.', '我把那封旧邮件移到了垃圾箱。'],
    ['Bin', 'bɪn', 'n.', '垃圾箱，废纸篓（英式）', 'You can restore the message from the *Bin*.', '你可以从废纸篓中恢复这封邮件。'],
    ['Purchases', 'ˈpɜːtʃəsɪz', 'n.', '购物，购买记录', 'Open *Purchases* to find your order details.', '打开“购物”查看订单详情。'],

    ['More', 'mɔː', 'adv.', '更多，展开', 'Click *More* to see the other folders.', '点击“更多”查看其他文件夹。'],
    ['Less', 'les', 'adv.', '更少，收起', 'Click *Less* to hide the extra folders.', '点击“收起”来隐藏更多文件夹。'],
    ['Categories', 'ˈkætəɡəriz', 'n.', '邮件分类', 'You can sort emails into *categories*.', '你可以将邮件分门别类。'],

    ['Tabs', 'tæbz', 'n.', '标签页，选项卡', 'My inbox has three *tabs*.', '我的收件箱有三个标签页。'],
    ['Thread', 'θred', 'n.', '邮件串，同一主题的往来邮件', 'Please reply in the same email *thread*.', '请在同一个邮件串中回复。'],
    ['Conversation', 'ˌkɒnvəˈseɪʃən', 'n.', '邮件会话', 'Open the *conversation* to see earlier replies.', '打开这组会话，查看之前的回复。'],

    ['Manage labels', 'ˈmænɪdʒ ˈleɪbəlz', 'phr.', '管理标签', 'Select *Manage labels* to rename a label.', '选择“管理标签”来重命名标签。'],
    ['Create new label', 'kriˈeɪt njuː ˈleɪbəl', 'phr.', '创建新标签', 'Click *Create new label* and type a name.', '点击“创建新标签”并输入名称。'],
    ['Manage subscriptions', 'ˈmænɪdʒ səbˈskrɪpʃənz', 'phr.', '管理订阅', 'Use *Manage subscriptions* to review your newsletters.', '在“管理订阅”里查看你订阅的简报。'],
  ]],
  ['邮件字段', [
    ['To', 'tuː', 'prep.', '收件人，发给', 'Put my address in the *To* field.', '把我的地址填在收件人栏。'],
    ['From', 'frɒm', 'prep.', '发件人，来自', 'Check the address in the *From* field.', '请核对发件人栏里的地址。'],
    ['Subject', 'ˈsʌbdʒɪkt', 'n.', '邮件主题', 'Keep the *subject* short and clear.', '让邮件主题简短明了。'],

    ['Sender', 'ˈsendə', 'n.', '发件人', 'Do you know the *sender* of this email?', '你认识这封邮件的发件人吗？'],
    ['Recipient', 'rɪˈsɪpiənt', 'n.', '收件人', 'Check the *recipient* before you hit Send.', '点击发送前，请核对收件人。'],
    ['Reply-To', 'rɪˈplaɪ tuː', 'n.', '回复地址', 'Replies go to the *Reply-To* address.', '回复会发到指定的回复地址。'],

    ['CC', 'ˌsiː ˈsiː', 'abbr.', '抄送（Carbon Copy）', 'Please put Alex in *CC*.', '请把 Alex 加到抄送栏。', 'C C'],
    ['BCC', 'ˌbiː siː ˈsiː', 'abbr.', '密送（Blind Carbon Copy）', 'Use *BCC* to keep recipients’ addresses private.', '使用密送来保护收件人的邮箱地址隐私。', 'B C C'],
    ['Priority', 'praɪˈɒrəti', 'n.', '优先级', 'Set the *priority* to high.', '将邮件的优先级设为高。'],

    ['Email', 'ˈiːmeɪl', 'n.', '电子邮件', 'I sent you an *email* this morning.', '我今天早上给你发了一封邮件。'],
    ['Message', 'ˈmesɪdʒ', 'n.', '消息，邮件', 'I just got your *message*.', '我刚刚收到你的邮件。'],
    ['Body', 'ˈbɒdi', 'n.', '邮件正文', 'Include the date in the *body* of the email.', '在邮件正文中写明日期。'],

    ['Attachment', 'əˈtætʃmənt', 'n.', '附件', 'The report is in the *attachment*.', '报告在附件里。'],
    ['Attached file', 'əˈtætʃt faɪl', 'n.', '随信附上的文件', 'Please review the *attached file*.', '请审阅随信附上的文件。'],
    ['Signature', 'ˈsɪɡnətʃə', 'n.', '签名，落款', 'I added my job title to my email *signature*.', '我在邮件签名中加上了职位。'],

    ['Greeting', 'ˈɡriːtɪŋ', 'n.', '开头的问候语', 'Start your email with a friendly *greeting*.', '用亲切的问候语作为邮件开头。'],
    ['Salutation', 'ˌsæljuˈteɪʃən', 'n.', '信首称呼，敬称', '“Dear Dr Lee” is a formal *salutation*.', '“尊敬的李博士”是正式的信首称呼。'],
    ['Closing', 'ˈkləʊzɪŋ', 'n.', '结束语', '“Best regards” is a common email *closing*.', '“Best regards” 是常见的邮件结束语。'],
  ]],
  ['邮件操作', [
    ['Send', 'send', 'v.', '发送', 'Can you *send* me the meeting notes?', '能把会议记录发给我吗？'],
    ['Receive', 'rɪˈsiːv', 'v.', '接收，收到', 'Did you *receive* my email?', '你收到我的邮件了吗？'],
    ['Reply', 'rɪˈplaɪ', 'v.', '回复', 'Please *reply* by Friday.', '请在周五之前回复。'],

    ['Reply all', 'rɪˈplaɪ ɔːl', 'phr.', '全部回复', 'Choose *Reply all* to include the whole team.', '选择“全部回复”，让邮件中的团队成员都收到回复。'],
    ['Forward', 'ˈfɔːwəd', 'v.', '转发（Fwd）', 'Could you *forward* the invitation to Mia?', '你能把邀请函转发给 Mia 吗？'],
    ['Delete', 'dɪˈliːt', 'v.', '删除', 'You can *delete* the old reminder.', '你可以删除那封旧的提醒邮件。'],

    ['Draft', 'drɑːft', 'n.', '一封草稿，初稿', 'I wrote a *draft* but haven’t sent it yet.', '我写了一封草稿，还没发出去。'],
    ['Save draft', 'seɪv drɑːft', 'phr.', '保存草稿', 'Click *Save draft* to finish writing later.', '点击“保存草稿”，稍后再写。'],
    ['Discard', 'dɪˈskɑːd', 'v.', '丢弃，舍弃', 'Do you want to *discard* this draft?', '你想丢弃这封草稿吗？'],

    ['Mark as read', 'mɑːk əz red', 'phr.', '标为已读', 'Select the emails and click *Mark as read*.', '选中邮件，然后点击“标为已读”。'],
    ['Mark as unread', 'mɑːk əz ʌnˈred', 'phr.', '标为未读', 'Choose *Mark as unread* to revisit it later.', '选择“标为未读”，方便稍后再看。'],
    ['Move to', 'muːv tuː', 'phr.', '移动到', 'Click *Move to* and select a folder.', '点击“移动到”并选择文件夹。'],

    ['Flag', 'flæɡ', 'v.', '标记，加旗标', 'Please *flag* emails that need a reply.', '请标记需要回复的邮件。'],
    ['Star', 'stɑː', 'v.', '加星标', 'I *star* messages I need to find quickly.', '我会给需要快速找到的邮件加上星标。'],
    ['Report spam', 'rɪˈpɔːt spæm', 'phr.', '举报垃圾邮件', 'Click *Report spam* to flag unwanted emails.', '点击“举报垃圾邮件”来标记骚扰邮件。'],

    ['Unsubscribe', 'ˌʌnsəbˈskraɪb', 'v.', '退订', 'You can *unsubscribe* from the newsletter at any time.', '你可以随时退订这份简报。'],
    ['Block sender', 'blɒk ˈsendə', 'phr.', '屏蔽发件人', 'Select *Block sender* from the menu.', '在菜单中选择“屏蔽发件人”。'],
    ['Download', 'ˌdaʊnˈləʊd', 'v.', '下载', 'Please *download* the attached schedule.', '请下载附件中的日程表。'],

    ['Print', 'prɪnt', 'v.', '打印', 'Could you *print* this email for me?', '能帮我打印这封邮件吗？'],
    ['Undo send', 'ʌnˈduː send', 'phr.', '撤销发送', 'I used *Undo send* to fix a typo.', '我用“撤销发送”功能改了一个错别字。'],
    ['Refresh', 'rɪˈfreʃ', 'v.', '刷新', 'Try to *refresh* your inbox.', '试着刷新一下收件箱。'],

    ['Sync', 'sɪŋk', 'v.', '同步', 'I *sync* my emails across devices.', '我在不同设备之间同步邮件。'],
    ['Snooze', 'snuːz', 'v.', '延后提醒已收到的邮件', 'You can *snooze* this email until Monday.', '你可以让这封邮件推迟到周一再提醒。'],
    ['Schedule', 'ˈʃedjuːl', 'v.', '安排定时发送', 'I’ll *schedule* the email for tomorrow morning.', '我会把这封邮件设为明早发送。'],
  ]],
  ['状态与标签', [
    ['Unread', 'ʌnˈred', 'adj.', '未读的', 'There are three *unread* emails in my inbox.', '我的收件箱里有三封未读邮件。'],
    ['Read', 'red', 'adj.', '已读的', 'The message is marked as *read*.', '这封邮件被标为已读。', 'red'],
    ['Flagged', 'flæɡd', 'adj.', '已标记的', 'Show me only the *flagged* messages.', '仅显示已标记的邮件。'],

    ['Pinned', 'pɪnd', 'adj.', '已置顶的', 'The *pinned* email stays at the top.', '置顶邮件一直显示在最上方。'],
    ['Muted', 'ˈmjuːtɪd', 'adj.', '已静音的', 'New replies in a *muted* thread may skip your inbox.', '已静音邮件串中的新回复可能会跳过收件箱。'],
    ['Junk', 'dʒʌŋk', 'n.', '垃圾邮件（也称 Spam）', 'Have you checked your *junk* folder?', '你查看过垃圾邮件文件夹了吗？'],

    ['Phishing', 'ˈfɪʃɪŋ', 'n.', '网络钓鱼，邮件诈骗', 'I reported the suspicious message as *phishing*.', '我把这封可疑的邮件举报为钓鱼邮件。'],
    ['Virus', 'ˈvaɪərəs', 'n.', '计算机病毒', 'The attachment may contain a *virus*.', '这个附件可能含有病毒。'],
    ['Malware', 'ˈmælweə', 'n.', '恶意软件', 'The system checks attachments for *malware*.', '系统会检查附件是否含有恶意软件。'],
  ]],
  ['设置与安全', [
    ['Settings', 'ˈsetɪŋz', 'n.', '设置', 'Open *Settings* to change the display language.', '打开“设置”更改显示语言。'],
    ['Filter', 'ˈfɪltə', 'n.', '过滤器', 'I set up a *filter* for receipts.', '我为收据邮件设置了一个过滤器。'],
    ['Rule', 'ruːl', 'n.', '规则', 'This *rule* sends invoices to a separate folder.', '这条规则会把发票邮件移到单独的文件夹。'],

    ['Auto-reply', 'ˌɔːtəʊ rɪˈplaɪ', 'n.', '自动回复', 'I set up an *auto-reply* before my trip.', '出行前我设置了自动回复。'],
    ['Vacation responder', 'vəˈkeɪʃən rɪˈspɒndə', 'n.', '休假自动回复功能', 'Turn on the *vacation responder* while you’re away.', '休假期间请开启休假自动回复。'],
    ['Notification', 'ˌnəʊtɪfɪˈkeɪʃən', 'n.', '通知，提醒', 'I got a *notification* about a new email.', '我收到了一条新邮件通知。'],

    ['Storage', 'ˈstɔːrɪdʒ', 'n.', '存储空间', 'Large attachments take up *storage* space.', '大附件会占用存储空间。'],
    ['Sync settings', 'sɪŋk ˈsetɪŋz', 'n.', '同步设置', 'Check the *sync settings* on your phone.', '查看手机上的同步设置。'],
    ['Password', 'ˈpɑːswɜːd', 'n.', '密码', 'Never share your *password* by email.', '切勿通过邮件分享密码。'],

    ['Sign in', 'saɪn ɪn', 'phr.', '登录', 'Please *sign in* to check your email.', '请登录查看邮件。'],
    ['Sign out', 'saɪn aʊt', 'phr.', '退出登录', 'Remember to *sign out* on shared computers.', '在公用电脑上记得退出登录。'],
    ['Two-factor authentication', 'ˌtuː ˈfæktər ɔːˌθentɪˈkeɪʃən', 'n.', '双重验证（2FA）', 'Turn on *two-factor authentication* for your account.', '为账号开启双重验证。'],

    ['Log in', 'lɒɡ ɪn', 'phr.', '登录，登入', 'I *log in* to my mailbox every morning.', '我每天早上都会登录邮箱。'],
    ['Log out', 'lɒɡ aʊt', 'phr.', '登出，注销登录', 'Please *log out* when you’re done.', '使用完毕后请退出登录。'],
    ['Account', 'əˈkaʊnt', 'n.', '账号，账户', 'I use a separate *account* for work.', '我用一个单独的账号处理工作邮件。'],

    ['Email address', 'ˈiːmeɪl əˌdres', 'n.', '电子邮箱地址', 'Could you confirm your *email address*?', '能确认一下你的邮箱地址吗？'],
    ['Recovery email', 'rɪˈkʌvəri ˈiːmeɪl', 'n.', '辅助邮箱，恢复邮箱', 'Keep your *recovery email* up to date.', '请及时更新你的辅助邮箱。'],
    ['Recovery phone', 'rɪˈkʌvəri fəʊn', 'n.', '账号恢复手机号', 'Check your *recovery phone* number.', '核对你的账号恢复手机号。'],

    ['Spam filter', 'spæm ˈfɪltə', 'n.', '垃圾邮件过滤器', 'The *spam filter* caught that email.', '垃圾邮件过滤器拦下了那封邮件。'],
    ['Whitelist', 'ˈwaɪtlɪst', 'n.', '白名单，允许列表', 'Add our newsletter address to your *whitelist*.', '把我们的简报地址加入允许列表。'],
    ['Blacklist', 'ˈblæklɪst', 'n.', '黑名单，阻止列表', 'The address is on the *blacklist*.', '这个地址在阻止列表中。'],
  ]],
  ['商务表达', [
    ['Dear [Name],', 'dɪə', 'phr.', '尊敬的……，亲爱的……', '*Dear Alex,* thank you for your email.', '亲爱的 Alex，感谢来信。', 'Dear Alex'],
    ['Hi [Name],', 'haɪ', 'phr.', '你好，……（较随意）', '*Hi Mia,* are you free this afternoon?', '你好，Mia，今天下午有空吗？', 'Hi Mia'],
    ['I hope this email finds you well.', 'aɪ həʊp ðɪs ˈiːmeɪl faɪndz juː wel', 'sent.', '希望您一切顺利。', '*I hope this email finds you well.* How was your trip?', '希望您一切顺利。旅途怎么样？'],

    ['I am writing to…', 'aɪ əm ˈraɪtɪŋ tə', 'phr.', '我写信是为了……', '*I am writing to* confirm our meeting time.', '我写信是想确认我们的会议时间。'],
    ['Please find attached…', 'pliːz faɪnd əˈtætʃt', 'phr.', '请查收附件中的……', '*Please find attached* the report.', '请查收附件中的报告。'],
    ['Attached please find…', 'əˈtætʃt pliːz faɪnd', 'phr.', '随信附上……（较正式）', '*Attached please find* the updated price list.', '随信附上更新后的价目表。'],

    ['Could you please…?', 'kʊd juː pliːz', 'phr.', '能否请您……？', '*Could you please* send me the agenda?', '能否请您把议程发给我？'],
    ['Thank you for your prompt reply.', 'θæŋk juː fə jɔː prɒmpt rɪˈplaɪ', 'sent.', '感谢您及时回复。', '*Thank you for your prompt reply.* That helps a lot.', '感谢您及时回复。这帮了我大忙。'],
    ['Looking forward to your reply.', 'ˈlʊkɪŋ ˈfɔːwəd tə jɔː rɪˈplaɪ', 'phr.', '期待您的回复。', 'Thanks again. *Looking forward to your reply.*', '再次感谢。期待您的回复。'],

    ['Please let me know if you have any questions.', 'pliːz let miː nəʊ ɪf juː hæv ˈeni ˈkwestʃənz', 'sent.', '如有任何问题，请告诉我。', 'The report is attached. *Please let me know if you have any questions.*', '报告已附上。如有任何问题，请告诉我。'],
    ['Best regards,', 'best rɪˈɡɑːdz', 'phr.', '致以问候，顺颂商祺', '*Best regards,* Alex', '致以问候，Alex'],
    ['Sincerely,', 'sɪnˈsɪəli', 'adv.', '谨上，诚挚地（正式落款）', '*Sincerely,* Mia Chen', '陈米娅谨上。'],

    ['FYI', 'ˌef waɪ ˈaɪ', 'abbr.', '供参考（For Your Information）', '*FYI*, the meeting starts at nine.', '供参考，会议九点开始。', 'F Y I'],
    ['ASAP', 'ˌeɪ es eɪ ˈpiː', 'abbr.', '尽快（As Soon As Possible）', 'Please send the final version *ASAP*.', '请尽快发送最终版本。', 'A S A P'],
    ['Loop in', 'luːp ɪn', 'phr.', '让某人加入邮件沟通', 'Can you *loop in* the design team?', '你能把设计团队也加到邮件讨论里吗？'],

    ['CC someone', 'ˌsiː ˈsiː ˈsʌmwʌn', 'phr.', '抄送给某人', 'Please *CC me* on your reply.', '回复时请抄送给我。', 'C C someone'],
    ['Follow up', 'ˌfɒləʊ ˈʌp', 'phr.', '跟进', 'I’d like to *follow up* on my last email.', '我想跟进一下上封邮件中提到的事。'],
    ['Touch base', 'tʌtʃ beɪs', 'phr.', '简短沟通，碰个头', 'Let’s *touch base* on Friday.', '我们周五简短沟通一下吧。'],
  ]],
];

const words = vocabulary.flatMap(([category, entries]) => entries.map(
  ([term, ipa, pos, meaning, example, translation, speech = term]) =>
    ({ category, term, ipa, pos, meaning, example, translation, speech })
));

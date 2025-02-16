var L = null;

const AuditModule = {
	AuditChannel: "1339933303775563857", 
	
	MessageRemoved: async function(m){		
		if(!m){ console.error(`Получено пустое сообщение! [Сообщение - Удалено] async function(${m})`); }
		const message_text = m.content.length > 1024 ? m.content.slice(0, 1021) + "..." : m.content;
		
		const Embed = new L.EmbedBuilder()
		.setTitle("Сообщение - Удалено")
		.setColor(L.Color.Red)
		.addFields(
			{ name: "Автор"    , value: L.ConvertUserToButton(m.author_id)    , inline: true },
			{ name: "В канале" , value: L.ConvertChannelToButton(m.channel_id), inline: true },
			{ name: "Сообщение", value: message_text || L.Field.UnknownContent }
		)
		.setFooter({ text: `Сообщение: ${m.id} | Автор: ${m.author_id}` });

		await L.SendMessageToChannel(AuditModule.AuditChannel,{ embeds: [Embed] });
		
		if(m.channel_id+"" == AuditModule.AuditChannel){
			await L.SendMessageToChannel(AuditModule.AuditChannel,"ТЫ СКАТИНА ТУПАЯ ЗАЕБАЛ УДАЛЯТЬ ИЗ АУДИТА СООБЩЕНИЯ ТВАРЬ Я ТЕБЯ НАЙДУ И УГАНДОШУ ТВАРЬ ТУПАЯ СУКА ТУАРЬ УМРИ НАХУЙ НА ПОЛУЧАЙ 👊👊👊👊👊👊👊")
		}
		
		L.Memory.RemoveMessage(m.id);
	},
	
	MessageChanged: async function(mo,mn){		
		if(!mo||!mn){ console.error(`Получено пустое сообщение! [Сообщение - Изменено] async function(${mo},${mn})`); }
		const message_old_text = mo.content.length > 1024 ? mo.content.slice(0, 1021) + "..." : mo.content;
		const message_new_text = mn.content.length > 1024 ? mn.content.slice(0, 1021) + "..." : mn.content;
		
		const Embed = new L.EmbedBuilder()
		.setTitle("Сообщение - Изменено")
		.setColor(L.Color.Yellow)
		.addFields(
			{ name: "Автор"    , value: L.ConvertUserToButton(mn.author.id)    , inline: true },
			{ name: "В канале" , value: L.ConvertChannelToButton(mn.channel.id), inline: true },
			{ name: "Старое содержимое", value: message_old_text || L.Field.UnknownContent },
			{ name: "Новое содержимое" , value: message_new_text || L.Field.UnknownContent }
		)
		.setFooter({ text: `Сообщение: ${mn.id} | Автор: ${mn.author.id}` });

		await L.SendMessageToChannel(AuditModule.AuditChannel,{ embeds: [Embed] });
		L.Memory.UpdateMessage(mn.id,mn.content);
	},
	
	UserJoin: async function(user){
		const server = await L.GetServer();
		const count = server.memberCount;
		
		const Embed = new L.EmbedBuilder()
		.setTitle("Пользователь - Прибыл")
		.setColor(L.Color.Green)
		.addFields(
			{ name: "Пользователь", value: L.ConvertUserToButton(user.id), inline: true },
			{ name: "Теперь людей", value: count+""                      , inline: true }
		)
		.setThumbnail(user.user.displayAvatarURL())
		.setFooter({ text: `Пользователь: ${user.id}` });

		await L.SendMessageToChannel(AuditModule.AuditChannel,{ embeds: [Embed] });
	},
	
	UserExit: async function(user){
		const server = await L.GetServer();
		const count = server.memberCount;
		
		const Embed = new L.EmbedBuilder()
		.setTitle("Пользователь - Ушёл")
		.setColor(L.Color.Red)
		.addFields(
			{ name: "Пользователь", value: L.ConvertUserToButton(user.id), inline: true },
			{ name: "Теперь людей", value: count+""                      , inline: true }
		)
		.setThumbnail(user.user.displayAvatarURL())
		.setFooter({ text: `Пользователь: ${user.id}` });

		await L.SendMessageToChannel(AuditModule.AuditChannel,{ embeds: [Embed] });
	},
	
		
	UserMute: async function(user,time){
		const server = await L.GetServer();
		const count = server.memberCount;
		
		const Embed = new L.EmbedBuilder()
		.setTitle("Пользователь - Замучен")
		.setColor(L.Color.Red)
		.addFields(
			{ name: "Пользователь", value: L.ConvertUserToButton(user.id)       , inline: true },
			{ name: "Время"       , value: time+" "+(time==1?"минуту":"минут")  , inline: true }
		)
		.setThumbnail(user.user.displayAvatarURL())
		.setFooter({ text: `Пользователь: ${user.id}` });

		await L.SendMessageToChannel(AuditModule.AuditChannel,{ embeds: [Embed] });
	},
	
	UserUnmute: async function(user,time){
		const server = await L.GetServer();
		const count = server.memberCount;
		
		const Embed = new L.EmbedBuilder()
		.setTitle("Пользователь - Размучен")
		.setColor(L.Color.Green)
		.addFields(
			{ name: "Пользователь", value: L.ConvertUserToButton(user.id)       , inline: true },
			{ name: "Оставалось"  , value: time+" "+(time==1?"минуту":"минут")  , inline: true }
		)
		.setThumbnail(user.user.displayAvatarURL())
		.setFooter({ text: `Пользователь: ${user.id}` });

		await L.SendMessageToChannel(AuditModule.AuditChannel,{ embeds: [Embed] });
	},
	
	UserVCJoin: async function(user,channel){
		const Embed = new L.EmbedBuilder()
		.setTitle("Голосовой - Прибыл")
		.setColor(L.Color.Green)
		.addFields(
			{ name: "Пользователь", value: L.ConvertUserToButton(user.id)      , inline: true },
			{ name: "В канале"    , value: L.ConvertChannelToButton(channel.id), inline: true }
		)
		.setThumbnail(user.user.displayAvatarURL())
		.setFooter({ text: `Пользователь: ${user.id}` });

		await L.SendMessageToChannel(AuditModule.AuditChannel,{ embeds: [Embed] });
	},
	
	UserVCRelocate: async function(user,channel,channel_new){
		const Embed = new L.EmbedBuilder()
		.setTitle("Голосовой - Перешёл")
		.setColor(L.Color.Yellow)
		.addFields(
			{ name: "Пользователь", value: L.ConvertUserToButton(user.id)          , inline: true },
			{ name: "Из"          , value: L.ConvertChannelToButton(channel.id)    , inline: true },
			{ name: "В"           , value: L.ConvertChannelToButton(channel_new.id), inline: true }
		)
		.setThumbnail(user.user.displayAvatarURL())
		.setFooter({ text: `Пользователь: ${user.id}` });

		await L.SendMessageToChannel(AuditModule.AuditChannel,{ embeds: [Embed] });
	},
	
	UserVCExit: async function(user,channel){
		const Embed = new L.EmbedBuilder()
		.setTitle("Голосовой - Вышел")
		.setColor(L.Color.Red)
		.addFields(
			{ name: "Пользователь", value: L.ConvertUserToButton(user.id)      , inline: true },
			{ name: "В канале"    , value: L.ConvertChannelToButton(channel.id), inline: true }
		)
		.setThumbnail(user.user.displayAvatarURL())
		.setFooter({ text: `Пользователь: ${user.id}` });

		await L.SendMessageToChannel(AuditModule.AuditChannel,{ embeds: [Embed] });
	},
	
    Install: function(L_) {
		L = L_;
		L.Bot.on("messageCreate", async (m) => {
			if(L.MessageFromMainServer(m)){
				L.Memory.SaveMessage(m);
				if(m.channel.id+"" == AuditModule.AuditChannel&&(m.author.id+"" != L.BotID&&m.author.id+""!= L.WoowzID)){
					await L.SendMessageToChannel(AuditModule.AuditChannel,L.ConvertUserToButton(m.author.id)+" ПОШЁЛ НАХУЙ ОТ СЮДОВА!!! ЭТОТ КАНАЛ ТОЛЬКО ДЛЯ МЕНЯ! ЕЩЁ ТВАРЬ ТУТ НАПИШЕШЬ Я ТЕБЯ ЛИЧНО НАЙДУ УЁБЩИЕ,"+L.ConvertUserToButton(m.author.id)+" Я ТЕБЕ ЖИВОТ ВСКРОЮ НАХУЙ");
				}
			}else{
				if(m.author.id!=L.BotID&&m.guild){
					m.reply("фу!!!! нахуй ты (или вы) меня сюда добавил!!! я работаю только тут!!! -> "+L.Invite+" ||крутая реклама))), а ибо нехуй бота добавлять куда попало||");
				}
			}
		});
		
		L.Bot.on("guildMemberAdd", async (u) => {
			if(L.UserFromMainServer(u)){
				await AuditModule.UserJoin(u);
			}
		});
		
		L.Bot.on("guildMemberRemove", async (u) => {
			if(L.UserFromMainServer(u)){
				await AuditModule.UserExit(u);
			}
		});
		
		L.Bot.on("messageUpdate", async (mo, mn) => {
			if(L.MessageFromMainServer(mn)&&mo.content!=mn.content){
				await AuditModule.MessageChanged(mo, mn);
			}
        });
		
		L.Bot.on("messageDelete", async (m) => {
			if(L.MessageFromMainServer(m)){
				await AuditModule.MessageRemoved(await L.Memory.GetMessage(m.id));
			}
		});
		
		L.Bot.on("voiceStateUpdate", async (so,sn) => {
			const u = sn.member;
			if (!so.channelId && sn.channelId) {
				if(L.ChannelFromMainServer(sn)){
					await AuditModule.UserVCJoin(u,sn.channel);
				}
			}

			if (so.channelId && !sn.channelId) {
				if(L.ChannelFromMainServer(so)){
					await AuditModule.UserVCExit(u,so.channel);
				}
			}

			if (so.channelId && sn.channelId && so.channelId != sn.channelId) {
				if(L.ChannelFromMainServer(so)&&L.ChannelFromMainServer(sn)){
					await AuditModule.UserVCRelocate(u,so.channel,sn.channel);
				}
			}
		});
		
		L.Bot.on("guildMemberUpdate", async (uo, un) => {
			if(L.UserFromMainServer(un)){
				if (uo.communicationDisabledUntil == null && un.communicationDisabledUntil != null) {
					var time = Math.ceil((un.communicationDisabledUntil - Date.now()) / 1000 / 60);
					await AuditModule.UserMute(un,time);
				}
				if (uo.communicationDisabledUntil != null && un.communicationDisabledUntil == null){
					var time = Math.round((uo.communicationDisabledUntil - Date.now()) / 1000 / 60);
					await AuditModule.UserUnmute(un,time);
				}
			}
        });
    }
};

module.exports = AuditModule;
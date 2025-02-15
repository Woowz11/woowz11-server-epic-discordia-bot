const L = {
	MainServerID: "1339539221010055201",
	MainServer: null,
	BotID: "1339950852898820239",
	WoowzID: "495215150165524481",
	
	Chats: [
		"1339940754013028455","1339940716318556190","1339935551293358112","1339940663512531078"
	],
	
	Color: {
		Green : "#18E24E",
		Yellow: "#F9D81B",
		Red   : "#EF2121"
	},
	
	Field: {
		UnknownUser: "Неизвестный пользователь",
		UnknownContent: "Невозможно отобразить (возможно стикер, файл, embed)"
	},
	
	Bot: null,
	EmbedBuilder: null,
	
	Memory: null,
	HelloBye: null,
	Otvetka: null,
	Reaction: null,
	SpecialChannels: null,
	AuditModule: null,
	Cycle: null,
	
	Install: function(bot, embedbuilder){
		L.Bot = bot;
		L.EmbedBuilder = embedbuilder;
		
		L.FS = require("fs");
		L.Path = require("path");
		
		L.Memory = require("./memory.js");
		L.Memory.Install(L);
		
		L.AuditModule = require("./audit.js");
		L.AuditModule.Install(L);
		
		L.HelloBye = require("./hello_bye.js");
		L.HelloBye.Install(L);
		
		L.Otvetka = require("./otvetka.js");
		L.Otvetka.Install(L);
		
		L.Reaction = require("./reaction.js");
		L.Reaction.Install(L);
		
		L.SpecialChannels = require("./specialchannels.js");
		L.SpecialChannels.Install(L);
		
		L.Cycle = require("./cycle.js");
		L.Cycle.Install(L);
		
		console.log(`Я РОДИЛСЯ -> ЭТО Я: ${bot.user.tag}!`);
		
		var StartMessageChannel = L.Chats.at(Math.floor(Math.random()*L.Chats.length));
		var StartMessage = [
			"ребята я снова с вами!!!","не прошло и пол года))))","всем привет я новый разработчик этого проекта!!!","я родился","hi","когда семён придумает ещё фразочек для этого бота?","кукишь какиш","START GEORGE NEGROID LOADINNG SYSTEM X64....","я не потерплю здесь матов!","😁","СПАСИТЕ МЕНЯ, МЕНЯ ДЕРЖАТ В ПОДВАЛЕ И ПЫТАЮЬТ Я ЧЕЛОВЕК МЕНЯ ЗАСТАВЛЯЮТ ИЗОБРАЖАТЬ БОТА СПАСИТЕ ПОЖАЛУЙСТА","Кегля."
		];
		L.SendMessageToChannel(StartMessageChannel,StartMessage.at(Math.floor(Math.random()*StartMessage.length)));
	},
	
	GetServer: async function(){
		if(L.MainServer==null){
			L.MainServer = await L.Bot.guilds.fetch(L.MainServerID);
		}
		return L.MainServer;
	},
	
	Emojes: ["😁","😳","🫀","🪳","👁‍🗨","🇮🇶","✈️","🔥","💥","💣","💀","👁️","🛐","✅","⬆️","☺️","😱","👋","👀","😔","👍","🥱","👊","😎","🙂","🥚","😊","⭐","🔥","🤡","🧱","🇫🇷","🐔"],
	
	ThatStringMediaLink: function(s){
		s = s.trim();
		
		const Regex_youtube      = /^https?:\/\/(www\.)?youtube\.com\/watch\?v=[^\s]+$/;
		const Regex_spotify      = /^https?:\/\/(open\.)?spotify\.com\/(track|album|playlist)\/[^\s]+$/;
		const Regex_tenor        = /^https?:\/\/(www\.)?tenor\.com\/[^\s]+$/;
		const Regex_discord_gif  = /^https?:\/\/(media\.)?discordapp\.net\/attachments\/[^\s]+\.gif(\?[^\s]*)?$/;
		const Regex_yandex_music = /^https?:\/\/(music\.)?yandex\.ru\/album\/\d+\/track\/\d+$/;
		const Regex_tiktok       = /^https?:\/\/(www\.)?tiktok\.com\/[^\s]+$/;
		const Regex_discord_media = /^https?:\/\/(cdn\.)?discordapp\.com\/attachments\/[^\s]+\.[^\s]+(\?[^\s]*)?$/;
		const Regex_discord_avatar = /^https?:\/\/(cdn\.)?discordapp\.com\/avatars\/[^\s]+\/[^\s]+\.webp(\?[^\s]*)?$/;
		const Regex_woowz_site    = /^https?:\/\/woowz11\.github\.io\/woowzsite\/[^\s]+$/;

		return Regex_youtube.test(s) || Regex_spotify.test(s) || Regex_tenor.test(s) || Regex_discord_gif.test(s) || Regex_yandex_music.test(s) ||  Regex_tiktok.test(s) || Regex_discord_media.test(s)
		|| Regex_discord_avatar.test(s) || Regex_woowz_site.test(s);
	},
	
    SendMessageToChannel: async function(ChannelID,Message){
		try{
			const c = await L.Bot.channels.fetch(ChannelID);
			if(c && c.isTextBased()){
				await c.send(Message);
			}else{
				console.error(`Канал с ID [${ChannelID}] не найден, или не является текстовым каналом! async SendMessageToChannel("${ChannelID}","${Message}")`);
			}
		}catch(error){
			console.error(`Ошибка при отправке сообщения! [${error.message}] async SendMessageToChannel("${ChannelID}","${Message}")`);
		}
	},
	
	SendFileToChannel: async function(ChannelID,FileName,Content){
		try{
			const c = await L.Bot.channels.fetch(ChannelID);
			if(c && c.isTextBased()){
				const p = L.Path.join(__dirname,FileName);
				L.FS.writeFileSync(p,Content);
				await c.send({files: [p]});
				L.FS.unlinkSync(p);
			}else{
				console.error(`Канал с ID [${ChannelID}] не найден, или не является текстовым каналом! async SendFileToChannel("${ChannelID}","${FileName}","${Content}")`);
			}
		}catch(error){
			console.error(`Ошибка при отправке сообщения! [${error.message}] async SendFileToChannel("${ChannelID}","${FileName}","${Content}")`);
		}
	},
	
	StringGeneralizedIncludes_Map: {
		'г': ['г','g','l','ґ'],
		'о': ['о','o','0','ó','𝑜','ʘ'],
		'в': ['в','ф','b','v','f'],
		'н': ['н','n','h','ҥ'],
		'к': ['к','k'],
	},
	
	StringGeneralizedIncludes: function(s,reg){
		s = s.toLowerCase();
		let regex = '';
		for (const c of reg.toLowerCase()) {
			if (L.StringGeneralizedIncludes_Map[c]) {
				regex += `[${L.StringGeneralizedIncludes_Map[c].join('')}]`;
			}else {
				regexPattern += char;
			}
		}
		return new RegExp(regex, 'i').test(s);
	},
	
	MessageThatText: function(m){
		return m.content && m.content.length > 0;
	},
	
	MessageFromMainServer: function(m){
		return m.guild.id+""==L.MainServerID;
	},
	
	ChannelFromMainServer: function(c){
		return c.guild.id+""==L.MainServerID;
	},
	
	UserFromMainServer: function(u){
		return u.guild.id+""==L.MainServerID;
	},
	
	ConvertUserToButton: function(id){
		return `<@${id}>`;
	},
	
	ConvertChannelToButton: function(id){
		return `https://discord.com/channels/${L.MainServerID}/${id}`;
	},
	
	BotCanRead: function(o,ThatUser){
		if(ThatUser){
			return L.UserFromMainServer(o) && o.id+""!=L.BodID;
		}else{
			return L.ChannelFromMainServer(o.channel) && !L.SpecialChannels.ThatSpecialChannel(o.channel.id) && o.channel.id+""!=L.AuditModule.AuditChannel && o.author.id+""!=L.BodID;
		}
	},
	
	FS: null,
	Path: null,
	
	CreateFolder: function(Path){
		if(!L.FS.existsSync(Path)){
			L.FS.mkdirSync(Path, { recursive: true });
		}
	}
};

module.exports = L;
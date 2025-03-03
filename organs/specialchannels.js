var L = null;

const SpecialChannels = {
	MediaChannel: "1340112332772216964",
	DaunChannel: "1339948188764733450",
	
	Install: function(L_){
		L = L_;
		
		L.Bot.on("messageCreate", async (m) => {
			if(L.MessageFromMainServer(m)&&m.author.id+""!=L.BotID){
				if(m.channel.id+""==SpecialChannels.MediaChannel){
					if (!((m.attachments.size > 0 && m.content.length == 0) || L.ThatStringMediaLink(m.content))) {
						await m.delete();
					}
				}
				
				if(m.channel.id==SpecialChannels.DaunChannel){
					m.react(Math.random()>0.5?"🐓":"🐔");
					if(Math.random()>0.2){
						L.UserJokes.CurseUser(m.author,"petuh",Math.random()/2);
					}
				}
			}
		});
	},
	
	ThatSpecialChannel: function(id){
		id = id+"";
		return id==SpecialChannels.MediaChannel;
	},
	
	RandomizeChatsPositions: async function(){
		var chat_names = [
			"общение","разговоры","общение-по-теме","миссклик","talk","разговорчики","беседа","аутизм","chat","голосовой","войс","ха-наебал","привет","😊","?????","тут-маты","главный","расчленёнка","админский","комната",
			"main","терпи","араб-привет","сам-пидор","калово","конституция","для-даунов","аудит","правила","","роблокс","смеха-ради","наёбка","литиум","бекрумс","экстра-бекрумс","reddit","vk","tiktok","музыка","рп","nsfw",
			"тефтеля","снизу-идиоты","сверху-идиоты","Hündinnen","херобрин","майнкрафт-2","рак","день-4","го-в-сфд","бот-даун","для-бота","https://","цена-сервера-1500$","трольный-хер","трольный-хер","гуга-гага",
			"нормально-общаемся)","ребята-тут-разговаривают-по-теме-а-не-по-оффтопу","бог-литиум-юнивёрса-просит-о-помощи","я-пишу-слова-а-мог-бы-пойти-в-вормс","чат-евреев","тут-общаются-уроды",
			"лицо-чекни","ха!!!-донатная-помойка-видите-ребята??","айзек-лох","лохерка-лошок","мда-чат-уродцев","свастчек","чат-с-мармеладным-червичком","кска-со-змеей","чатик🔞🔞🔞",
			"nswf-разчленёнка-бан-кемперство-бан-оскорбление-вувза-растрел-потом-ноги-с-корнями-нахуй-вырву-потом-уже-бан","я-качок","тут-карапузы-разговаривают","америкос-с-апатией",
			"падла","пидрство-18+","топорик-в-голову-запихаю-потом-будешь-орать","приветик)-я-анюта-из-самары"
		];
		const chat_prefix = "『💬』";
		
		var chat_descriptions = [
			"file:///F:/woowzsite/bloodraw.html","у вас одна попытка, написать копро","😁😁","ролиплей канал","Pugneum-H starred your repository 3 days ago @Woowz11 profile Woowz11/woowzsit",
			"описание","да оно тоже случайное, как и название каналов","кубики пресса","САШ НЕ ТРОГАЙ ПАВЛА!!!!!","undefined <- это если что прикол вувз","жёско бьют","Тут случайное описание чата",
			"ОН В ТУАЛЕТЕ ЗАСТРЯЛ","Затраханные люди разговаривают с другими затраханными людьми","Вувз очень сильно просит чтобы я дописал эти слова","Кто щас мне сказал это пойдём выйдем: Вот такой вот чат у нас тут)))",
			"Ебло набью если что то скажешь про писечника левое нахуй","Найди семью челендж чат","Докс деанон сват фсб бинго конфа"
		];
		
		const server = await L.GetServer();
		const chats = L.Chats;;
		
		function shuffleArray(array) {
			for (let i = array.length - 1; i > 0; i--) {
				const j = Math.floor(Math.random() * (i + 1));
				[array[i], array[j]] = [array[j], array[i]];
			}
			return array;
		}

        const shuffledChannels = shuffleArray(chats);

		async function randChat(id,i){
			var channel = await server.channels.cache.get(id);
			var chat_name_index = Math.floor(Math.random() * chat_names.length);
			var chat_name = chat_prefix+chat_names[chat_name_index];
			chat_names.splice(chat_name_index,1);
			
			var chat_description_index = Math.floor(Math.random() * chat_descriptions.length);
			var chat_description = "["+(i+1)+"] "+chat_descriptions[chat_description_index];
			chat_descriptions.splice(chat_description_index,1);
			
			await channel.setPosition(i);
			if(chat_name.length>100){chat_name = chat_name.slice(0,97)+"..."}
			await channel.setName(chat_name);
			await channel.setTopic(chat_description);
		}
		
        for (let i = 0; i < shuffledChannels.length; i++) {
			var channel = shuffledChannels[i];
			randChat(channel,i);
        }

	}
};

module.exports = SpecialChannels;
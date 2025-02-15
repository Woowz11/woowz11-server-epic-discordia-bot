var L = null;

const Otvetka = {
	Install: function(L_){
		L = L_;
		
		L.Bot.on("messageCreate", async (m) => {
			if(L.BotCanRead(m)){
				var Message = m.content;
				if(Message){
					Message = Message.toLowerCase();
					
					if(Math.random()>0.8){
						if(Message.includes("<@1339950852898820239>")){
							var otvet = [
								"себя пингани!!!","привет, как твои дела?","напиши \"привет\" и ты получишь бонус!"
							];
							m.reply(otvet.at(Math.floor(Math.random()*otvet.length)));
						}
						
						if(Message.includes("говно")){
							var otvet = [
								"САМ ТЫ ГОВНО!","CFV NS UJDYJ!","ПИШЁВ НАХУЙ!","ОБОСРИСЬ!!!","💩💩💩💩"
							];
							m.reply(otvet.at(Math.floor(Math.random()*otvet.length)));
						}
						
						if(Message.includes("нахуй")&&Message.includes("иди")){
							var otvet = [
								"САМ ПОШЁЛ НАХУЙ ГОЛОВОРЕЗ!","МАМКА ТВОЯ ГДЕ? я сам хз","ты кто"
							];
							m.reply(otvet.at(Math.floor(Math.random()*otvet.length)));
						}
						
						if(Message.includes("python")||Message.includes("пайтон")){
							var otvet = [
								"фу говно","фу бля это же говно полное пайтон ваш","луа даже лучше чем пайтон","пайтон незаслуженно популярный!!!"
							];
							m.reply(otvet.at(Math.floor(Math.random()*otvet.length)));
						}
						
						if(Message.includes("литиум")){
							var otvet = [
								"🤤","я бы сыграл)))))"
							];
							m.reply(otvet.at(Math.floor(Math.random()*otvet.length)));
						}
						
						if(Message.endsWith("*")){
							var otvet = [
								"чё с первого раза правильно было не написать???","ха проебался!!!!","учи язык!!"
							];
							m.reply(otvet.at(Math.floor(Math.random()*otvet.length)));
						}
						
						if(Message=="я"){
							var otvet = [
								"свинья!!!","свинота!!!"
							];
							m.reply(otvet.at(Math.floor(Math.random()*otvet.length)));
						}else{
							if(Message.length==1){
								var otvet = [
									"ну ичё","ну и чего ты добиваешься а??","засунь себе в жопу этот символ!!!!"
								];
								m.reply(otvet.at(Math.floor(Math.random()*otvet.length)));
							}
						}
						
						if(Message.includes("апатия")){
							var otvet = [
								":)","ешь таблетки","ура!!!!!"
							];
							m.reply(otvet.at(Math.floor(Math.random()*otvet.length)));
						}
						
						if(Message.includes("спать")){
							var otvet = [
								"Я НЕ БУДУ СПАТЬ, МНЕ НЕ НУЖЕН ОТДЫХ!","😴","я не семён)"
							];
							m.reply(otvet.at(Math.floor(Math.random()*otvet.length)));
						}
					}
					
					if(Math.random()>0.3){
						if(Message.length>1000){
							var otvet = [
								"НЕ СПАМЬ БЛЯ","УДАЛИ","НЕ ПИШИ ТАК МНОГО Я ТЕБЯ УБЬЮ сорри миссклк","﷽","у меня нет личной жизни"
							];
							m.reply(otvet.at(Math.floor(Math.random()*otvet.length)));
						}						
					}
					
					if(!Message.includes("говно")&&!Message.includes("govno")&&L.StringGeneralizedIncludes(Message,"говно")){
						var otvet = [
							"ДОДИК!!! ПОПЫТАЛСЯ СЛОВО ГОВНО ЗАКОДИРОВАТЬ?!!!! ПОМЕНЯВ БУКВЫ???? ВО ДАУН ПРИДУМАЛ)))))))) Я ТЕБЯ УБЬЮ БЕГИ НАХУЙ ладно это уже флуд",
							"еблан успокося!!!!!!!!! нельзя так делать заменять символы я же бедни бот я не вижу что ты там пишешь я вижу только какие-то уебанские цифорки а не формы вектора символов боже учи информатику"
						];
						m.reply(otvet.at(Math.floor(Math.random()*otvet.length)));
					}
				}
			}
		});
	}
};

module.exports = Otvetka;
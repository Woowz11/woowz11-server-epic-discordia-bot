var L = null;

const Cycle = {
	Install: function(L_){
		L = L_;
		
		var OneSec = 1000;
		var TenSec = OneSec*10;
		var Minute = TenSec*6;
		var Hour = Minute*60;
		
		setInterval(() => {
			Cycle.Per10Seconds();
		}, TenSec);
		Cycle.Per10Seconds();
		
		setInterval(() => {
			Cycle.PerMinute();
		}, Minute);
		Cycle.PerMinute();
		
		setInterval(() => {
			Cycle.PerHour();
		}, Hour);
		Cycle.PerHour();
	},
	
	Per10Seconds: async function(){
		L.UserJokes.UpdateCurse();
	},
	
	PerMinute: async function(){
		
	},
	
	PerHour: async function(){
		await L.SpecialChannels.RandomizeChatsPositions();
	}
};

module.exports = Cycle;
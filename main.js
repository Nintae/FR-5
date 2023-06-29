const Masha = 6468479;
const Dasha = 3134556;
const Sasha = 97616554;
const Krist = 234234345;
const listHome = {
	Masha,
	Dasha,
	Sasha,
	Krist,
}
const phoneBook = {
	listWork: {
		"John": 123456789,
		"Jane Doe": 987654321,
		"Jim Smith": 111111111,
		"Demid": 64631,
		"Dasha": 6464,
		"": 96875758,
	},
	addWork(name, number) {
		this.listWork[name] = number;
	},
	delWork(name) {
		delete this.listWork[name];
	},
	listHome,
	addHome(name, number) {
		this.listHome[name] = number;
	},
	delHome(name) {
		delete this.listHome[name];
	},
	listOther: {
		"hfjyhfjuy": "648468uguyftyd"
	},
};

phoneBook.delWork("Demid");
phoneBook.addHome("Demid", 646497898);
phoneBook.addWork("Pete");
phoneBook.delHome("Krist");
phoneBook.addWork("Krist", 97978435)
delete phoneBook.listWork["Dasha"];
delete phoneBook.listOther;
phoneBook.listHome["Demid"] = 6498797;
phoneBook.listHome["byka"] = 646446541;
phoneBook.listHome['version'] = 1;
phoneBook.listHome.model = 313;
phoneBook.listHome['support'] = "";

function contacts(input,fullName) {
	const nameOut = "Нет данных";
	const message = "нет номера";
	const listCheckW = phoneBook.listWork;
	const listCheckH = phoneBook.listHome;
	const emptyName = fullName === undefined;
	if (input === 'Work' && emptyName) {
		console.log("list", (input), ":");
		for (const name in listCheckW) {
			console.log(!name ? nameOut : name, "-", !listCheckW[name] ? message : listCheckW[name]);
		}
		return;
	} if (input === 'Home' && emptyName) {
		console.log("list", (input), ":");
		for (const name in listCheckH) {
			console.log(!name ? nameOut : name, "-", !listCheckH[name] ? message : listCheckH[name]);
		}
	} else {
		console.log("Поиск записи", fullName, "в", (input));
		console.log(fullName,"-",phoneBook.listWork[fullName]);
		// console.log(fullName,"-",phoneBook.listHome[fullName]);
	}
}
contacts("Work");
contacts("Home");
contacts("Work","Demid");
contacts("Home","Demid");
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
	const nameOut = "без имени";
	const message = "нет номера";
	const searchOut = `Контакт или номер отсутствует.`;
	const listCheckW = phoneBook.listWork;
	const listCheckH = phoneBook.listHome;
	const nameCheckW = phoneBook.listWork[fullName] === undefined;
	const nameCheckH = phoneBook.listHome[fullName] === undefined;
	const emptyName = fullName === undefined;
	const undefName = fullName === "";
	if (input === 'Work' && emptyName) {
		console.log(`list${input}:`);
		for (const name in listCheckW) {
			console.log(!name ? nameOut : name, "-", !listCheckW[name] ? message : listCheckW[name]);
		}
		return;
	} if (input === 'Home' && emptyName) {
		console.log(`list${input}:`);
		for (const name in listCheckH) {
			console.log(!name ? nameOut : name, "-", !listCheckH[name] ? message : listCheckH[name]);
		}
	} if (input === 'Work' && !emptyName) {
		console.log("Поиск записи", emptyName || undefName ? nameOut : fullName, "в", (input));
		console.log(nameCheckW ? searchOut : fullName + " -", !listCheckW[fullName] ? " " : listCheckW[fullName]);
	} else if (input === 'Home' && !emptyName) {
		console.log("Поиск записи", emptyName || undefName ? nameOut : fullName, "в", (input));
		console.log(nameCheckH ? searchOut : fullName + " -", !listCheckH[fullName] ? " " : listCheckH[fullName]);
}
}
contacts("Work");
contacts("Home");
contacts("Work","");
contacts("Work","Demid");
contacts("Work","Pete");
contacts("Work","Krist");
contacts("Home","");
contacts("Home","Demid");
contacts("Home","Pete");
contacts("Home","Krist");

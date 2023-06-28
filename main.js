const telegramContact = {
    "Ellillie": "Котейка",
    "Olga": "Малыша",
    "Dimi": +37377817170
    };
    
    console.log(telegramContact);
    
    telegramContact["Julia Black"] = "Сестра черная";
    telegramContact["Dimi"] = "Учитель";
    telegramContact["Fedor"] = 123;
    
    console.log(telegramContact.JuliaBlack);
    
    delete telegramContact["Fedor"];
    
    console.log(telegramContact);
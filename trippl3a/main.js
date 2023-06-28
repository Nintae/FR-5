const contactsList = {
    'name1': '+7-123-123-1212',
    'name2': '+7-234-234-2323',
    'name3': '+7-345-345-3434',
}

const phoneBook = {
    contactsList,

    logContacts() {
        console.log(this.contactsList)
    },

    createContact(name, number) {
        if (name in this.contactsList) {
            console.log('this name is already taken')
        } else {
            this.contactsList[name] = number
            console.log(this.contactsList[name])
        }
        return;
    },

    deleteContact(name) {
        delete this.contactsList[name]
        return;
    }
}

delete phoneBook.contactsList.name2
phoneBook.contactsList["name4"] = '+7-456-456-4545'

phoneBook.contactsList["name1"] = '+7-121-121-1212'

phoneBook.logContacts()
phoneBook.createContact('name5', '+7-567-567-5656')
phoneBook.createContact('name1', 'test')
phoneBook.logContacts()
phoneBook.deleteContact('name3')
for (const contactName in phoneBook.contactsList) {
    console.log(`${contactName} - ${phoneBook.contactsList[contactName]}`)
}
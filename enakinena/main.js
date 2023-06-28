const stradaMentors = {
  list: {
    "first mentor": "Banan",
    "second mentor": "Danis",
    "third mentor": "Vitaly",
    "fourth mentor": "Dmitry S",
    "fifth mentor": "Igor Panov",
  },

  showMentors() {
    console.log(
      `Первый ментор: ${this.list["first mentor"]} \rВторой ментор: ${this.list["second mentor"]} \rТретий ментор: ${this.list["third mentor"]} \rЧетвёртый ментор: ${this.list["fourth mentor"]}\rПятый ментор: ${this.list["fifth mentor"]}`
    );
  },
};

stradaMentors.showMentors();

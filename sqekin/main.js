const FAVORITE_ARTISTS_MESSAGE = "List of favorite artists: \n";
const TOTAL_ARTISTS_MESSAGE = "\nTotal:";
const FOUND_ARTIST_MESSAGE = " - Founded!"
const NOT_FOUND_ARTIST_MESSAGE = " - Not found :("
const PLAYS_MESSAGE = " - Number of plays: ";
let artistsTotal = 0;

function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min) + min)
}

let musicLibrary = {
    favoriteArtist: {
        "Five Finger Death Punch": PLAYS_MESSAGE + getRandomInt(0,500),
        "Wolfmother": PLAYS_MESSAGE + getRandomInt(0,500),
        "Falling In Reverse": PLAYS_MESSAGE + getRandomInt(0,500),
        "Kansas": PLAYS_MESSAGE + getRandomInt(0,500),
        "Johnny Cash": PLAYS_MESSAGE + getRandomInt(0,500),
        "Rival Sons": PLAYS_MESSAGE + getRandomInt(0,500),
    },

    log() {
        for (const name in this.favoriteArtist) {
            artistsTotal++;
            console.log(name + this.favoriteArtist[name]);
        }
    },

    add(name) {
        this.favoriteArtist[name] = PLAYS_MESSAGE + getRandomInt(0,500);
    },

    remove(name) {
        delete this.favoriteArtist[name];
    },

    check(artistName) {
        if (musicLibrary.favoriteArtist[artistName]) {
            return artistName + FOUND_ARTIST_MESSAGE;
        } else {
            return artistName + NOT_FOUND_ARTIST_MESSAGE;
        }
    }
};

console.log(FAVORITE_ARTISTS_MESSAGE);
musicLibrary.add("Sum41");
musicLibrary.remove("Johnny Cash");
musicLibrary.log();
console.log(TOTAL_ARTISTS_MESSAGE, artistsTotal);

console.log(musicLibrary.check("Sum41"));
export const phone = "0700364446"

export const email = "alphaxardgacuuru47@gmail.com"

export const instagram = "https://www.instagram.com/alphaxard_gacuuru"

export const facebook = "https://www.facebook.com/alphaxard.gacuuru"

/** A wa.me link that opens a chat with Black Photography, with the message typed in. */
export const whatsappLink = (message = "Hi, I'd like to book a shoot.") =>
	`https://wa.me/254700364446?text=${encodeURIComponent(message)}`

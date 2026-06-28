import bcrypt from 'bcrypt';
const saltRounds = 10;//how many times hashing algorithm peforms its internal computation
//function developers create to hash a user's password before storing it in a database
export const hashPassword = (password)=>{
    const salt = bcrypt.genSaltSync(saltRounds);
    console.log(salt);
    return bcrypt.hashSync(password,salt);   
}
export const comparePassword = (plain,hashed)=>{
    bcrypt.compareSync(plain, hashed);
}


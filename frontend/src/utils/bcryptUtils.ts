const saltRounds = import.meta.env.SALT_ROUNDS as string;
import bcrypt from "bcrypt";


export const dataHashed = (data: string) => {
    const salt = bcrypt.genSaltSync(Number(saltRounds));
    return bcrypt.hashSync(data, salt);
}

export const dataCompared = ({ data, encrypted }: { data: string, encrypted: string }) => {
    return bcrypt.compareSync(data, encrypted);
}
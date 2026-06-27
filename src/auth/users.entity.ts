import { Entity,Column,PrimaryGeneratedColumn } from "typeorm";

export enum Role {
    ADMIN ="admin",
    CLIENT = "client"
}
@Entity("users")
export class Users {
    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    firstname : string;

    @Column()
    lastname: string;

    @Column()
    email: string;

    @Column()
    password : string;

    @Column({type:"enum",enum:Role,default:Role.CLIENT})
    role : Role;
}
import { JoinTable } from "typeorm/browser";
import { Entity, OneToMany, PrimaryGeneratedColumn, ManyToMany, ManyToOne } from "typeorm/browser";
import Company from "./company.entity.js";

@Entity('CompanySkill')
export class CompanySkill {
  @PrimaryGeneratedColumn()
  id: number

  @ManyToMany('Company', (company: any) => company.company_technologies)
  companies: Company[]



}

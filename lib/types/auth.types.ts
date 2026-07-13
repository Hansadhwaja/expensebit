import { currenciesOptions } from "@/constants"
import { ISession } from "../models/Session.model"
import { Types } from "mongoose"

export type Currency = (typeof currenciesOptions)[number]["value"]

export type SessionType = ISession & {
  _id: Types.ObjectId
}

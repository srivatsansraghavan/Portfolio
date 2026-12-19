import moment from "moment";
import {
  addCareTakenModel,
  getCareTakenDetailsModel,
  changeCareTakenModel,
} from "../models/caretakenModel.js";
import type { NextFunction, Request, Response } from "express";
import type { IUserSchema } from "../dto/schema.dto.js";
import type { ICareTakenBody } from "../dto/requests.dto.js";

export async function addCareTaken(req: Request<unknown, unknown, ICareTakenBody>, res: Response, next: NextFunction) {
  try {
    const user = req.user as IUserSchema;
    const addCareTaken = await addCareTakenModel({
      care_giver: user.user_email,
      care_taken_of: req.body.care_taken_of,
      care_taken_name: req.body.care_taken_name,
      care_taken_dob: moment(req.body.care_taken_dob, "MM/DD/YYYY").format(
        "DD/MM/YYYY"
      ),
      care_taken_gender: req.body.care_taken_gender,
      care_taken_added_time: moment().format("MM/DD/YYYY HH:mm:ss"),
      care_last_accessed: true,
    });
    if (addCareTaken._id) {
      await changeCareTakenModel(addCareTaken._id, user.user_email);
      res.status(200).json({
        message: `Care can now be provided to ${req.body.care_taken_name}`,
        addedCareTaken: addCareTaken,
      });
    } else {
      res
        .status(404)
        .json({ message: "Unable to add details. Please try later!" });
    }
  } catch (err) {
    return next(err);
  }
}

export async function getCareTakenDetails(req: Request, res: Response, next: NextFunction) {
  try {
    const user = req.user as IUserSchema;
    const careTakenDetails = await getCareTakenDetailsModel(
      user.user_email
    );
    res.status(200).json(careTakenDetails);
  } catch (err) {
    return next(err);
  }
}

export async function changeCareTaken(req: Request, res: Response, next: NextFunction) {
  try {
    const user = req.user as IUserSchema;
    const changeCareTaken = await changeCareTakenModel(
      req.body.care_taken_id,
      user.user_email
    );
    if(!changeCareTaken) {
      res.status(409).json({ message: 'Cannot change to active care taken since it is already the active one. ' });
      return;
    }
    res.status(200).json(changeCareTaken);
  } catch (err) {
    return next(err);
  }
}

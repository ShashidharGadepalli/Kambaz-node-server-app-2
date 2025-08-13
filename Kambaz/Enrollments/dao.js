import Database from "../Database/index.js";
import { v4 as uuidv4 } from "uuid";
import model from "./model.js";

export function enrollUserInCourse(userId, courseId) {

    // if (!Database.Enrollments) {
    //     Database.Enrollments = [];
    // }

    // const existingEnrollment = Database.Enrollments.find(
    //     enrollment => enrollment.user === userId && enrollment.course === courseId
    // );

    // if (!existingEnrollment) {
    //     Database.Enrollments.push({
    //         _id: uuidv4(),
    //         user: userId,
    //         course: courseId
    //     });
    // }
    return model.create({ user: userId, course: courseId, _id: `${userId}-${courseId}` });
}

export function unenrollUserFromCourse(userId, courseId) {
    // if (!Database.Enrollments) {
    //     Database.Enrollments = [];
    //     return;
    // }

    // Database.Enrollments = Database.Enrollments.filter(
    //     enrollment => !(enrollment.user === userId && enrollment.course === courseId)
    // );
    return model.deleteOne({ user: userId, course: courseId });
}

export async function findCoursesForEnrolledUser(userId) {

    // if (!Database.Enrollments) {
    //     return [];
    // }

    // const userEnrollments = Database.Enrollments.filter(
    //     enrollment => enrollment.user === userId
    // );
    // const courseIds = userEnrollments.map(enrollment => enrollment.course);
    // return courseIds;
    const enrollments = await model.find({ user: userId }).populate('course');
    return enrollments.map(enrollment => enrollment.course._id);
}

export async function findEnrolledUsersForCourse(courseId) {
    // if (!Database.Enrollments) {
    //     return [];
    // }

    // const courseEnrollments = Database.Enrollments.filter(
    //     enrollment => enrollment.course === courseId
    // );

    // return courseEnrollments.map(enrollment => enrollment.user);

    const enrollments = await model.find({ course: courseId }).populate('user');
    return enrollments.map(enrollment => enrollment.user._id);
}
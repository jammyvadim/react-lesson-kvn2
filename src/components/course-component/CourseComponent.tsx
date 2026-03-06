import './CourseComponent.css'
import type {FC} from "react";
// import type {CourseModel} from "../../models/CourseModel.ts";
import type {TypeCourse} from "../../models/CourseModel.ts";

type PropsType = {
    course: TypeCourse
}
export const CourseComponent: FC<PropsType> = ({course}) => {
    return (
        <li>{course.title} {course.monthDuration}</li>
    );
};
import type {FC} from "react";

// звичайний стиль
import './MyComponent.css'

// модульний стиль
import styles from './MyComponent.module.css'

type MyComponentPropType = {text: string}

// variant 1
// function MyComponent({text}: MyComponentPropType){
//     return <div>{text}</div>
// }
// export default MyComponent

// variant 2
const MyComponent: FC<MyComponentPropType> = ({text}) => {
    // return <div className={'target'}>{text}</div>
    return <div className={styles.target2}>{text}</div>
}
export default MyComponent

// rsc -  ця команда після Tab сама створить наступний блок:
// import React from 'react';
//
// const MyComponent = () => {
//     return (
//         <div>
//
//         </div>
//     );
// };
//
// export default MyComponent;


// rscp -  ця команда після Tab сама створить наступний блок:
// import React from 'react';
// import PropTypes from 'prop-types';
//
// const MyComponent = props => {
//     return (
//         <div>
//
//         </div>
//     );
// };
//
// MyComponent.propTypes = {
//
// };
//
// export default MyComponent;
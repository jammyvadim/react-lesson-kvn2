import type {FC} from "react";

type MyComponentPropType = {text: string}

// variant 1
// function MyComponent({text}: MyComponentPropType){
//     return <div>{text}</div>
// }
// export default MyComponent

// variant 2
const MyComponent: FC<MyComponentPropType> = ({text}) => {
    return <div>{text}</div>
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
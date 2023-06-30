import _ from 'lodash';
const testObject = {
    name: 'test',
    type: 'object',
}
const justLink = testObject
justLink.name = 'link'
console.log(testObject)

const simpleCopy = Object.assign({}, testObject)
simpleCopy.name = 'copy'
console.log(simpleCopy)
console.log(testObject)

const testObject2 = {
    name: 'test',
    type: 'object',
    props: {
        1: '123',
        a: 'abc'
    }
}

const deepCopy = structuredClone(testObject2)
deepCopy.props[1] = '1'
deepCopy.props.a = 'a'
console.log(testObject2)

const humanObject = {
    name: 'Elvis',
    surname: 'Turner',
    props: {
        height: 182,
        age: 22,
        married: false,
        work: 'programmer',
    },
}

const humanObjectClone = _.cloneDeep(humanObject)
humanObjectClone.name = 'Will'
humanObjectClone.props.age = 24
console.log(humanObject)
console.log(humanObjectClone)
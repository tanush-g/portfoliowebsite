import React from 'react'

const NextLink = React.forwardRef(function NextLinkMock(
    { href, ...props },
    ref
) {
    return <a href={href} ref={ref} {...props} />
})

export default NextLink

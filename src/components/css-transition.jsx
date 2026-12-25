import { cloneElement, useCallback, useRef } from 'react';
import { CSSTransition } from 'react-transition-group';

// React 19 removed findDOMNode. Keep each transition tied to its actual DOM node.
export default function DOMTransition({ children, ...props }) {
  const nodeRef = useRef(null);
  const childRef = children.props.ref;
  const attachRef = useCallback(
    node => {
      nodeRef.current = node;
      if (typeof childRef === 'function') {
        childRef(node);
      } else if (childRef) {
        childRef.current = node;
      }
    },
    [childRef],
  );

  return (
    <CSSTransition {...props} nodeRef={nodeRef}>
      {cloneElement(children, { ref: attachRef })}
    </CSSTransition>
  );
}

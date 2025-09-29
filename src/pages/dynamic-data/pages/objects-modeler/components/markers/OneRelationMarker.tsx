const OneRelationMarker = () => {
  return (
    <svg style={{ position: "absolute", top: 160, left: 40 }}>
      <defs>
        <marker
          id="one-relation-marker-right-default"
          viewBox="0 0 62 62"
          markerHeight={15}
          markerWidth={15}
          refX={25}
          refY={22}
        >
          <svg
            width="60"
            height="45"
            viewBox="0 0 60 45"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            strokeWidth={3.5}
          >
            <path d="M0 22H60M45 0V45" stroke="#b1b1b7" />
          </svg>
        </marker>

        <marker
          id="one-relation-marker-left-default"
          viewBox="0 0 62 62"
          markerHeight={15}
          markerWidth={15}
          refX={35}
          refY={22}
        >
          <svg
            width="60"
            height="45"
            viewBox="0 0 60 45"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            strokeWidth={3.5}
          >
            <path d="M60 22H0M15 0V45" stroke="#b1b1b7" />
          </svg>
        </marker>

        <marker
          id="one-relation-marker-right-selected"
          viewBox="0 0 62 62"
          markerHeight={15}
          markerWidth={15}
          refX={25}
          refY={22}
        >
          <svg
            width="60"
            height="45"
            viewBox="0 0 60 45"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            strokeWidth={4}
          >
            <path d="M0 22H60M45 0V45" stroke="var(--primary)" />
          </svg>
        </marker>

        <marker
          id="one-relation-marker-left-selected"
          viewBox="0 0 62 62"
          markerHeight={15}
          markerWidth={15}
          refX={35}
          refY={22}
        >
          <svg
            width="60"
            height="45"
            viewBox="0 0 60 45"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            strokeWidth={4}
          >
            <path d="M60 22H0M15 0V45" stroke="var(--primary)" />
          </svg>
        </marker>
      </defs>
    </svg>
  );
};

export default OneRelationMarker;

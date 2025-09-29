const ManyRelationMarker = () => {
  return (
    <svg style={{ position: "absolute", top: 160, left: 40 }}>
      <defs>
        <marker
          id="many-relation-marker-left-default"
          viewBox="0 0 62 62"
          markerHeight={15}
          markerWidth={15}
          refX={25}
          refY={31}
        >
          <svg
            width="63"
            height="62"
            viewBox="0 0 63 62"
            fill="none"
            strokeWidth={4}
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M2 31L62 1M2 31H62M2 31L62 61" stroke="#b1b1b7" />
          </svg>
        </marker>

        <marker
          id="many-relation-marker-right-default"
          viewBox="0 0 62 62"
          markerHeight={10}
          markerWidth={10}
          refX={25}
          refY={31}
        >
          <svg
            width="63"
            height="62"
            viewBox="0 0 63 62"
            fill="none"
            strokeWidth={6}
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M61 31H1M61 31L1 1M61 31L1 61" stroke="#b1b1b7" />
          </svg>
        </marker>

        <marker
          id="many-relation-marker-left-selected"
          viewBox="0 0 62 62"
          markerHeight={15}
          markerWidth={15}
          refX={25}
          refY={31}
        >
          <svg
            width="63"
            height="62"
            viewBox="0 0 63 62"
            fill="none"
            strokeWidth={4}
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M2 31L62 1M2 31H62M2 31L62 61" stroke="var(--primary)" />
          </svg>
        </marker>

        <marker
          id="many-relation-marker-right-selected"
          viewBox="0 0 62 62"
          markerHeight={10}
          markerWidth={10}
          refX={25}
          refY={31}
        >
          <svg
            width="63"
            height="62"
            viewBox="0 0 63 62"
            fill="none"
            strokeWidth={6}
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M61 31H1M61 31L1 1M61 31L1 61" stroke="var(--primary)" />
          </svg>
        </marker>
      </defs>
    </svg>
  );
};

export default ManyRelationMarker;

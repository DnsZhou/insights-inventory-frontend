import React from 'react';
import PropTypes from 'prop-types';
import AsyncComponent from '@redhat-cloud-services/frontend-components/AsyncComponent';

const RoadmapTab = ({ inventoryId }) => {
  return (
    <AsyncComponent
      scope="roadmap"
      module="./HostLifecycle"
      inventoryId={inventoryId}
    />
  );
};

RoadmapTab.propTypes = {
  inventoryId: PropTypes.string.isRequired,
};

export default RoadmapTab;

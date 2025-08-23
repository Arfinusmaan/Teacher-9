const SkillCard = ({
  skillName,
  icon: IconComponent,
  description
}) => {
  return (
    <div className="surface-elevated p-6 hover:shadow-large transition-shadow duration-normal group">
      <div className="space-y-4">
        <div className="text-primary group-hover:text-primary-light transition-colors duration-normal">
          {IconComponent && <IconComponent size={32} />}
        </div>
        
        <div className="space-y-2">
          <h3 className="text-lg font-medium text-gray-800 leading-tight">
            {skillName}
          </h3>
          
          {description && (
            <p className="text-caption text-gray-600 leading-normal">
              {description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SkillCard;
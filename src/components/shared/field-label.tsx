interface FieldLabelProps extends Omit<React.ComponentProps<'label'>, 'className'> {
  isHidden?: boolean;
  isRequired?: boolean;
  isOptional?: boolean;
}

export function FieldLabel({ isHidden, isRequired, isOptional, htmlFor, children, ...props }: FieldLabelProps) {
  const Tag = htmlFor ? 'label' : 'span';

  return (
    <Tag htmlFor={htmlFor} className={isHidden ? 'sr-only' : 'mb-1.5 block text-sm font-medium'} {...(props as object)}>
      {children}
      {isRequired && (
        <span aria-hidden="true" className="text-destructive">
          {' '}
          *
        </span>
      )}
      {isOptional && <span className="font-normal text-muted-foreground"> (optional)</span>}
    </Tag>
  );
}

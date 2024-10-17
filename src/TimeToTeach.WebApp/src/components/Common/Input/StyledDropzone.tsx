import { FunctionComponent, useCallback, useMemo } from 'react';
import { Accept, useDropzone } from 'react-dropzone';

const baseStyle: { [key: string]: any } = {
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  padding: '20px',
  borderWidth: 2,
  borderRadius: 2,
  borderColor: '#eeeeee',
  borderStyle: 'dashed',
  backgroundColor: '#fafafa',
  color: '#bdbdbd',
  outline: 'none',
  transition: 'border .24s ease-in-out',
};

const focusedStyle: { [key: string]: any } = {
  borderColor: '#2196f3',
};

const acceptStyle: { [key: string]: any } = {
  borderColor: '#00e676',
};

const rejectStyle: { [key: string]: any } = {
  borderColor: '#ff1744',
};

type StyledDropzoneProps = {
  acceptedFiles: Accept;
  displayText?: string | undefined;
  multiple?: boolean;
  onDrop: (aceeptedFiles: File[]) => void;
};

export const StyledDropzone: FunctionComponent<StyledDropzoneProps> = ({
  acceptedFiles,
  displayText = "Drag 'n' drop some files here, or click to select files",
  multiple = true,
  onDrop,
}) => {
  const { getRootProps, getInputProps, isFocused, isDragAccept, isDragReject } =
    useDropzone({ onDrop, accept: acceptedFiles, multiple });

  const style = useMemo(
    () => ({
      ...baseStyle,

      ...(isFocused ? focusedStyle : {}),

      ...(isDragAccept ? acceptStyle : {}),

      ...(isDragReject ? rejectStyle : {}),
    }),

    [isFocused, isDragAccept, isDragReject],
  );

  return (
    <div className="container">
      <div {...getRootProps({ style })}>
        <input {...getInputProps()} />
        <p>{displayText}</p>
      </div>
    </div>
  );
};

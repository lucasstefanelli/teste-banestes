import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

interface InputTipos {
    placeholder: string,
    value: string,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export default function Input({placeholder, value, onChange}: InputTipos){
    return (
        <InputGroup className="mb-3">
            <Form.Control
                placeholder={placeholder}
                aria-label={placeholder}
                value={value}
                onChange={onChange}
            />
        </InputGroup>
    );
}
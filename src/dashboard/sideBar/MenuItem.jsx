import { IconPhoto, IconPrinter, IconCameraSelfie } from '@tabler/icons-react';
import { Accordion } from '@mantine/core';

export default function MenuItem() {
  
  return (
    <Accordion variant="filled" radius="md" defaultValue="photos">
      <div className='bg-amber-200'>
      <Accordion.Item 	 value="photos" >
      <div className='bg-blue-950 text-white'>
        <Accordion.Control color='white'
          icon={<IconPhoto size={22} stroke={1.5} color="white" />}
        >
          <p className='text-stone-50'>Recent photos</p>
        </Accordion.Control>
        <div>
        <Accordion.Panel >
          <p>
            abc
          </p>
        </Accordion.Panel>
        </div>
        </div>
      </Accordion.Item>
      </div>

      

      
        
    </Accordion>
  );
}

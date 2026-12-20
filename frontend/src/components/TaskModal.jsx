import { Modal, Input, RadioGroup, Radio, Chip } from "@heroui/react"

import Button from "./Button"

export default function TaskModal({
    handleAction,
    children, 
    actionName, 
    isOpen,
    onOpenChange, 
    data,
    setData,
}) {

    return (
        <Modal>
            {children}
            <Modal.Backdrop isOpen={isOpen} onOpenChange={onOpenChange}>
                <Modal.Container placement="center">
                    <Modal.Dialog>
                        <Modal.CloseTrigger />
                        <Modal.Header>
                            <Modal.Heading >{actionName}</Modal.Heading>
                        </Modal.Header>
                        <Modal.Body>
                            <Input fullWidth aria-label="Name" className="mb-5" placeholder="Apa tugas kamu?" value={data?.title} onChange={(e) => setData(prev => ({...prev, title : e.target.value }) ) } maxLength={58}/>
                            <RadioGroup value={data?.status} onChange={(e) => setData(prev => ({...prev, status : e }) )} defaultValue={'PENDING'} className={""} orientation="horizontal" name="plan">                                  
                                <Radio value="PENDING">
                                    <Radio.Content>
                                        <Radio.Control>
                                            <Radio.Indicator />
                                        </Radio.Control>
                                        <Chip className="bg-gray-500">Pending</Chip>
                                    </Radio.Content>
                                </Radio>
                                <Radio value="INPROGRESS">
                                    <Radio.Content>
                                        <Radio.Control>
                                            <Radio.Indicator />
                                        </Radio.Control>
                                        <Chip className="bg-blue-500" >In Progress</Chip>
                                    </Radio.Content>
                                </Radio>
                                <Radio value="COMPLETED">
                                    <Radio.Content>
                                        <Radio.Control>
                                            <Radio.Indicator />
                                        </Radio.Control>
                                        <Chip className="bg-green-500">Completed</Chip>
                                    </Radio.Content>
                                </Radio>
                                <Radio value="CANCEL">
                                    <Radio.Content>
                                        <Radio.Control>
                                            <Radio.Indicator />
                                        </Radio.Control>
                                        <Chip className="bg-red-500">Cancel</Chip>
                                    </Radio.Content>
                                </Radio>        
                            </RadioGroup>
                        </Modal.Body>
                        <Modal.Footer>
                            <Button onPress={handleAction} className="w-full bg-green-500" slot="close" >
                                {actionName}
                            </Button>
                        </Modal.Footer>
                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>
    )
}
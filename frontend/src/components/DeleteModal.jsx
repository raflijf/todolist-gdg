import { Modal, Button } from "@heroui/react"

export default function DeleteModal({handleDelete, isOpen, onOpenChange}) {
    return (
        <Modal>
            <Modal.Backdrop isOpen={isOpen} onOpenChange={onOpenChange}>
                <Modal.Container placement="center">
                    <Modal.Dialog className="sm:max-w-[360px]">
                        <Modal.CloseTrigger />
                        <Modal.Header>
                            <Modal.Heading className="text-red-500">Hapus tugas ini</Modal.Heading>
                        </Modal.Header>
                        <Modal.Body>
                            <p>
                                Kamu tidak bisa memulihkannya lagi ketika tugas ini dihapus.
                            </p>
                        </Modal.Body>
                        <Modal.Footer>
                            <Button onPress={handleDelete} className="w-full " variant="danger" slot="close" >
                                Hapus
                            </Button>
                        </Modal.Footer>
                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>
    )
}